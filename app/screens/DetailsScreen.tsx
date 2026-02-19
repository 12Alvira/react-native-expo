import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { RootStackParamList, Product } from "../types";
import { fetchProductById } from "../services/api";
import LazyImage from "../components/LazyImage";
import tw from "../config/tw";

type Props = NativeStackScreenProps<RootStackParamList, "Detail">;

const DetailRow = ({
  label,
  value,
  capitalize,
  last,
}: {
  label: string;
  value: string;
  capitalize?: boolean;
  last?: boolean;
}) => (
  <View
    style={[
      tw`flex-row justify-between items-center p-4`,
      !last && tw`border-b border-gray-50`,
    ]}
  >
    <Text style={tw`text-sm font-medium`}>{label}</Text>
    <Text
      style={[
        tw`text-sm text-dark font-semibold text-right`,
        capitalize && tw`capitalize`,
      ]}
    >
      {value}
    </Text>
  </View>
);

const DetailScreen = ({ route, navigation }: Props) => {
  const { productId } = route.params;
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  const getProduct = async () => {
    try {
      const data = await fetchProductById(productId);
      setProduct(data);
    } catch (err) {
      console.error("Error", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getProduct();
  }, []);

  if (loading) {
    return (
      <View style={tw`flex-1 justify-center items-center bg-surface`}>
        <ActivityIndicator size="large" color="#6366f1" />
      </View>
    );
  }

  if (!product) {
    return (
      <View style={tw`flex-1 justify-center items-center bg-surface`}>
        <Text style={tw`text-base`}>Product not found</Text>
        <TouchableOpacity onPress={() => navigation.goBack()} style={tw`mt-3`}>
          <Text style={tw`text-base font-semibold text-primary`}>Go back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={tw`flex-1 bg-surface`}>
      <TouchableOpacity
        style={tw`flex-row items-center px-4 py-3`}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={20} color="#1e293b" />
        <Text style={tw`text-base font-medium ml-2`}>Back</Text>
      </TouchableOpacity>

      <ScrollView>
        <View style={tw`h-72 bg-white mx-4 rounded-3xl p-5 shadow`}>
          <LazyImage uri={product.image} style={tw`w-full h-full`} />
        </View>

        <View style={tw`p-4`}>
          <View
            style={tw`flex-row items-center self-start px-3 py-1 rounded-full mb-3`}
          >
            <Ionicons name="pricetag-outline" size={12} color="#6366f1" />
            <Text
              style={tw`text-xs font-semibold text-primary capitalize ml-1`}
            >
              {product.category}
            </Text>
          </View>

          <Text style={tw`text-2xl font-bold leading-8 mb-4`}>
            {product.title}
          </Text>

          <View style={tw`flex-row justify-between items-center mb-6`}>
            <Text style={tw`text-3xl font-black text-primary`}>
              ${product.price.toFixed(2)}
            </Text>

            <View style={tw`items-end`}>
              <View style={tw`flex-row items-center mt-1`}>
                <Ionicons
                  name="star"
                  size={11}
                  color="#f59e0b"
                  style={tw`mr-1`}
                />
                <Text style={tw`text-xs`}>
                  {product.rating.rate} ({product.rating.count} reviews)
                </Text>
              </View>
            </View>
          </View>

          <View style={tw`mb-6`}>
            <Text style={tw`text-sm font-bold uppercase mb-3`}>
              About this product
            </Text>
            <Text style={tw`text-base leading-6`}>{product.description}</Text>
          </View>

          <View style={tw`mb-6`}>
            <Text style={tw`text-sm font-bold uppercase mb-3`}>
              Product Details
            </Text>
            <View style={tw`bg-white rounded-2xl overflow-hidden shadow`}>
              <DetailRow label="Product ID" value={`${product.id}`} />
              <DetailRow label="Category" value={product.category} capitalize />
              <DetailRow label="Price" value={`$${product.price.toFixed(2)}`} />
              <DetailRow label="Rating" value={`${product.rating.rate}`} />
              <DetailRow
                label="Total Reviews"
                value={product.rating.count.toString()}
                last
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default DetailScreen;
