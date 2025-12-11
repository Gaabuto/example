import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL;

export const jsonAxios = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});