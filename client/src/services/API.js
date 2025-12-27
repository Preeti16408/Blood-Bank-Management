import axios from "axios";

const defaultBase = "http://localhost:8080/api/v1";
const API = axios.create({ baseURL: process.env.REACT_APP_BASEURL || defaultBase });

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    // ensure no accidental trailing space
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;
