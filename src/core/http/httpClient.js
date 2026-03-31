import axios from "axios";

// Generic axios instance for public APIs (no auth).
const httpClient = axios.create({
  timeout: 15000,
});

export default httpClient;
