import axios from "axios";
import { Product } from "../types";

const api = axios.create({
  baseURL: "https://fakestoreapi.com",
  timeout: 10000,
});

export const fetchProducts = async () => {
  const { data } = await api.get<Product[]>("/products");
  return data;
};

export const fetchProductById = async (id: number) => {
  const { data } = await api.get<Product>(`/products/${id}`);
  return data;
};

export const fetchCategories = async () => {
  const { data } = await api.get<string[]>("/products/categories");
  return data;
};
