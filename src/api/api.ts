import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api/v1", // Spring Boot backend
  withCredentials: true, // required for session cookies
});

export default api;
