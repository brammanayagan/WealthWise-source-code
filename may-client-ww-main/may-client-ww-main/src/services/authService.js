

import api from "./api.js";

const authService = {
  
  
  
  register: async (userData) => {
    return await api.post("/auth/register", userData);
  },

  
  
  
  login: async (userData) => {
    return await api.post("/auth/login", userData);
  },

  
  
  
  logout: async () => {
    return await api.post("/auth/logout");
  },

  
  
  
  getProfile: async () => {
    return await api.get("/auth/profile");
  },
};

export default authService;