import React, { useState, useEffect } from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TouchableWithoutFeedback,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { SortOption, FilterOption } from "../types";
import tw from "../config/tw";

interface Props {
  visible: boolean;
  onClose: () => void;
  sortOptions: SortOption[];
  filterOptions: FilterOption[];
  selectedSort: SortOption | null;
  selectedFilter: string | null;
  onApply: (sort: SortOption | null, filter: string | null) => void;
  onReset: () => void;
}

const FilterSortModal: React.FC<Props> = ({
  visible,
  onClose,
  sortOptions,
  filterOptions,
  selectedSort,
  selectedFilter,
  onApply,
  onReset,
}) => {
  const [tempSort, setTempSort] = useState<SortOption | null>(selectedSort);
  const [tempFilter, setTempFilter] = useState<string | null>(selectedFilter);

  useEffect(() => {
    if (visible) {
      setTempSort(selectedSort);
      setTempFilter(selectedFilter);
    }
  }, [visible]);

  const handleApply = () => {
    onApply(tempSort, tempFilter);
    onClose();
  };

  const handleReset = () => {
    setTempSort(null);
    setTempFilter(null);
    onReset();
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      statusBarTranslucent
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={tw`flex-1`} />
      </TouchableWithoutFeedback>

      <SafeAreaView
        style={tw`bg-gray-100 rounded-t-3xl px-5 pt-4 pb-4 max-h-3/4`}
      >
        <View style={tw`w-10 h-1 bg-gray-300 rounded-full self-center mb-4`} />
        <Text style={tw`text-lg font-bold mb-5`}>Sort & Filter</Text>

        <ScrollView>
          <Text style={tw`text-xs font-bold uppercase mb-2`}>Sort By</Text>
          {sortOptions.map((opt) => (
            <TouchableOpacity
              key={opt.value}
              style={[
                tw`p-4 rounded-xl mb-1.5 flex-row justify-between items-center`,
                tempSort?.value === opt.value ? tw`bg-primary` : tw`bg-surface`,
              ]}
              onPress={() => setTempSort(opt)}
            >
              <Text
                style={[
                  tw`text-sm capitalize`,
                  tempSort?.value === opt.value
                    ? tw`text-white font-semibold`
                    : tw`text-dark`,
                ]}
              >
                {opt.label}
              </Text>
              {tempSort?.value === opt.value && (
                <Ionicons name="checkmark" size={16} color="#fff" />
              )}
            </TouchableOpacity>
          ))}

          <Text style={tw`text-xs font-bold uppercase mb-2 mt-5`}>
            Filter by Category
          </Text>
          <TouchableOpacity
            style={[
              tw`p-4 rounded-xl mb-1.5 flex-row justify-between items-center`,
              !tempFilter ? tw`bg-primary` : tw`bg-surface`,
            ]}
            onPress={() => setTempFilter(null)}
          >
            <Text
              style={[
                tw`text-sm`,
                !tempFilter ? tw`text-white font-semibold` : tw`text-dark`,
              ]}
            >
              All Categories
            </Text>
            {!tempFilter && (
              <Ionicons name="checkmark" size={16} color="#fff" />
            )}
          </TouchableOpacity>

          {filterOptions.map((opt) => (
            <TouchableOpacity
              key={opt.value}
              style={[
                tw`p-4 rounded-xl mb-1.5 flex-row justify-between items-center`,
                tempFilter === opt.value ? tw`bg-primary` : tw`bg-surface`,
              ]}
              onPress={() => setTempFilter(opt.value)}
            >
              <Text
                style={[
                  tw`text-sm capitalize`,
                  tempFilter === opt.value
                    ? tw`text-white font-semibold`
                    : tw`text-dark`,
                ]}
              >
                {opt.label}
              </Text>
              {tempFilter === opt.value && (
                <Ionicons name="checkmark" size={16} color="#fff" />
              )}
            </TouchableOpacity>
          ))}
        </ScrollView>

        <View style={tw`flex-row mt-5`}>
          <TouchableOpacity
            style={tw`flex-1 p-2 rounded-lg border-2 border-primary items-center mr-3`}
            onPress={handleReset}
          >
            <Text style={tw`text-primary font-bold text-base`}>Reset All</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={tw`flex-1 p-2 rounded-lg bg-primary items-center`}
            onPress={handleApply}
          >
            <Text style={tw`text-white font-bold text-base`}>Apply</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </Modal>
  );
};

export default FilterSortModal;
