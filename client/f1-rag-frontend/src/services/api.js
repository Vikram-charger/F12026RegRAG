import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000/api/rag/",
});

export const askQuestion = (question) =>
  API.post("/ask", { question });

export const uploadDoc = (file) => {
  const formData = new FormData();
  formData.append("file", file);

  return API.post("/upload", formData);
};