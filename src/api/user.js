import axios from "axios";

export const createUser = async (userData) => {
  const response = await axios.post("https://fakestoreapi.com/users", userData);
  return response.data;
};
// wokelefy@mailinator.com
export const login = async (credentials) => {
  const response = await axios.post(
    "https://fakestoreapi.com/auth/login",
    credentials
  );
  return response.data;
};
