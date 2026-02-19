import React, { useEffect, useState, useMemo, useCallback } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  FlatList,
  RefreshControl,
  TextInput,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import {
  RootStackParamList,
  Product,
  SortOption,
  FilterState,
  FilterOption,
} from "../types";
import { fetchProducts, fetchCategories } from "../services/api";
import { useDebounce } from "../hooks/useDebounce";
import LazyImage from "../components/LazyImage";
import FilterSortModal from "../components/FilterSortModal";
import tw from "../config/tw";
import { SafeAreaView } from "react-native-safe-area-context";

type Props = NativeStackScreenProps<RootStackParamList, "List">;

const SORT_OPTIONS: SortOption[] = [
  {
    label: "Price: Low to High",
    value: "price_asc",
    field: "price",
    order: "asc",
  },
  {
    label: "Price: High to Low",
    value: "price_desc",
    field: "price",
    order: "desc",
  },
  { label: "Name: A - Z", value: "name_asc", field: "title", order: "asc" },
  { label: "Name: Z - A", value: "name_desc", field: "title", order: "desc" },
];

const ListScreen = ({ navigation }: Props) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<FilterOption[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterState, setFilterState] = useState<FilterState>({
    selectedCategory: null,
    sortOption: null,
  });
  const [modalVisible, setModalVisible] = useState(false);

  const debouncedSearch = useDebounce(searchQuery, 400);

  const fetchListData = async () => {
    try {
      const [prods, cats] = await Promise.all([
        fetchProducts(),
        fetchCategories(),
      ]);
      setProducts(prods);
      setCategories(cats.map((c: string) => ({ label: c, value: c })));
    } catch (err) {
      console.error("Error", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchListData();
  }, []);

  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchListData();
    setRefreshing(false);
  };

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (debouncedSearch.trim()) {
      result = result.filter((p) =>
        p.title.toLowerCase().includes(debouncedSearch.toLowerCase()),
      );
    }

    if (filterState.selectedCategory) {
      result = result.filter(
        (p) => p.category === filterState.selectedCategory,
      );
    }

    if (filterState.sortOption) {
      const { field, order } = filterState.sortOption;
      result.sort((a, b) => {
        const aVal = a[field];
        const bVal = b[field];
        if (typeof aVal === "number" && typeof bVal === "number")
          return order === "asc" ? aVal - bVal : bVal - aVal;
        if (typeof aVal === "string" && typeof bVal === "string")
          return order === "asc"
            ? aVal.localeCompare(bVal)
            : bVal.localeCompare(aVal);
        return 0;
      });
    }

    return result;
  }, [products, debouncedSearch, filterState]);

  const hasActiveFilters =
    filterState.selectedCategory || filterState.sortOption;

  const renderItem = useCallback(
    ({ item }: { item: Product }) => (
      <TouchableOpacity
        style={tw`flex-row bg-white rounded-2xl mb-3 overflow-hidden shadow`}
        onPress={() => navigation.navigate("Detail", { productId: item.id })}
      >
        <LazyImage uri={item.image} style={tw`w-25 h-28`} />
        <View style={tw`flex-1 p-3 justify-between`}>
          <Text
            style={tw`text-sm font-semibold text-dark leading-5`}
            numberOfLines={2}
          >
            {item.title}
          </Text>
          <View style={tw`self-start bg-surface px-2 py-1 rounded-md mt-1`}>
            <Text style={tw`text-xs capitalize`}>{item.category}</Text>
          </View>
          <View style={tw`flex-row justify-between items-center mt-2`}>
            <Text style={tw`text-lg font-extrabold text-primary`}>
              ${item.price.toFixed(2)}
            </Text>
            <View style={tw`flex-row items-center px-2 py-1 rounded-lg`}>
              <Ionicons name="star" size={11} color="#f59e0b" />
              <Text style={tw`text-xs font-bold ml-1`}>{item.rating.rate}</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    ),
    [navigation],
  );

  const renderEmpty = () => (
    <View style={tw`flex-1 items-center pt-20`}>
      <Ionicons name="search-outline" size={48} color="#cbd5e1" />
      <Text style={tw`text-lg font-bold  mt-3`}>No results found</Text>
    </View>
  );

  if (loading) {
    return (
      <View style={tw`flex-1 justify-center items-center bg-surface`}>
        <ActivityIndicator size="large" color="#6366f1" />
        <Text style={tw`text-sm mt-3`}>Loading products</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={[tw`flex-1 bg-surface`]}>
      <View style={tw`flex-row justify-between items-center px-4 pt-4 pb-2`}>
        <Text style={tw`text-3xl font-bold text-dark`}>Products</Text>
      </View>

      <View style={tw`flex-row items-center px-4 mb-2`}>
        <View
          style={tw`flex-1 flex-row items-center bg-gray-100 rounded-xl px-3 py-2.5 mr-2`}
        >
          <Ionicons name="search-outline" size={18} color="#94a3b8" />
          <TextInput
            style={tw`flex-1 text-base text-dark ml-2 p-0`}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search by title"
            placeholderTextColor="#94a3b8"
            returnKeyType="search"
            autoCorrect={false}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery("")}>
              <Ionicons name="close-circle" size={18} color="#94a3b8" />
            </TouchableOpacity>
          )}
        </View>
        <TouchableOpacity
          style={[
            tw`p-2.5 rounded-xl border-2`,
            hasActiveFilters
              ? tw`bg-primary border-primary`
              : tw`border-primary`,
          ]}
          onPress={() => setModalVisible(true)}
        >
          <Ionicons
            name="options-outline"
            size={22}
            color={hasActiveFilters ? "#fff" : "#6366f1"}
          />
        </TouchableOpacity>
      </View>

      {hasActiveFilters && (
        <View style={tw`flex-row flex-wrap px-4 mb-2`}>
          {filterState.sortOption && (
            <View
              style={tw`flex-row items-center bg-primary-light px-3 py-1 rounded-full mr-2 mb-1`}
            >
              <Text
                style={tw`text-xs font-semibold text-primary capitalize mr-1`}
              >
                {filterState.sortOption.label}
              </Text>
              <TouchableOpacity
                onPress={() =>
                  setFilterState((p) => ({ ...p, sortOption: null }))
                }
              >
                <Ionicons name="close" size={13} color="#6366f1" />
              </TouchableOpacity>
            </View>
          )}
          {filterState.selectedCategory && (
            <View
              style={tw`flex-row items-center bg-primary-light px-3 py-1 rounded-full mr-2 mb-1`}
            >
              <Text
                style={tw`text-xs font-semibold text-primary capitalize mr-1`}
              >
                {filterState.selectedCategory}
              </Text>
              <TouchableOpacity
                onPress={() =>
                  setFilterState((p) => ({ ...p, selectedCategory: null }))
                }
              >
                <Ionicons name="close" size={13} color="#6366f1" />
              </TouchableOpacity>
            </View>
          )}
        </View>
      )}

      <FlatList
        data={filteredProducts}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={renderEmpty}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={["#6366f1"]}
          />
        }
        contentContainerStyle={[tw`px-4 pt-2 pb-6`]}
      />

      <FilterSortModal
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        sortOptions={SORT_OPTIONS}
        filterOptions={categories}
        selectedSort={filterState.sortOption}
        selectedFilter={filterState.selectedCategory}
        onApply={(sort, filter) =>
          setFilterState({ sortOption: sort, selectedCategory: filter })
        }
        onReset={() =>
          setFilterState({ selectedCategory: null, sortOption: null })
        }
      />
    </SafeAreaView>
  );
};

export default ListScreen;
