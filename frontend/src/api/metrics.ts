import api from "./axios";

export const getCPU = () => api.get("/metrics/cpu");

export const getMemory = () => api.get("/metrics/memory");

export const getDisk = () => api.get("/metrics/disk");