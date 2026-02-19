export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export interface FilterState {
  selectedCategory: string | null;
  sortOption: SortOption | null;
}

export type SortOrder = "asc" | "desc";

export interface SortOption {
  label: string;
  value: string;
  field: keyof Product;
  order: SortOrder;
}

export interface FilterOption {
  label: string;
  value: string;
}

export type RootStackParamList = {
  List:
    | {
        filterState?: FilterState;
      }
    | undefined;
  Detail: {
    productId: number;
  };
};
