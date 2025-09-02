// src/api/products.js
import axios from "axios";

const API_URL = "https://fakestoreapi.com/products";

// GET products
export const getProducts = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};

export const getProductDetails = async (id) => {
  const res = await axios.get(`https://fakestoreapi.com/products/${id}`);
  return res.data;
};
