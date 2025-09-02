import axios from "axios";

const API_URL = "https://fakestoreapi.com/products";

// GET all products
export const getProducts = async () => {
  const { data } = await axios.get(API_URL);
  return data;
};

// POST new product
export const createProduct = async (product) => {
  const { data } = await axios.post(API_URL, product);
  return data;
};

// DELETE product by id
export const deleteProduct = async (id) => {
  const { data } = await axios.delete(`${API_URL}/${id}`);
  return data;
};
