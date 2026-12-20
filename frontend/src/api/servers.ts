import api from "./axios";

export function getServers() {
  return api.get("/servers");
}