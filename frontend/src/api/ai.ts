import axios from "axios";

const API = "http://127.0.0.1:8000";

export async function askAI(message: string) {
  return axios.post(`${API}/ai/chat`, {
    message,
  });
}