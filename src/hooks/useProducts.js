// src/hooks/useProducts.js
import { useQuery } from "@tanstack/react-query";
import { getProductDetails, getProducts } from "../api/products";

export function useProducts() {
  return useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });
}
export const useProductDetails = (id) => {
  return useQuery({
    queryKey: ["product", id], // the cache key
    queryFn: () => getProductDetails(id), // fetch function
    enabled: !!id, // only fetch if id exists
  });
};
