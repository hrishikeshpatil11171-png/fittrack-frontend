import axios from "axios";

const API = axios.create({
  baseURL: "https://fittrack-backend-az6z.onrender.com/api",
});

export default API;

