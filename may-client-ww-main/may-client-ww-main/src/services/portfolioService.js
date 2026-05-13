

import api from "./api.js";

const portfolioService = {
  
  
  
  createAsset: async (assetData) => {
    return await api.post("/portfolio", assetData);
  },

  
  
  
  getPortfolio: async (page = 1, limit = 10, type = "") => {
    let query = `?page=${page}&limit=${limit}`;

    if (type) {
      query += `&type=${type}`;
    }

    return await api.get(`/portfolio${query}`);
  },

  
  
  
  updateAsset: async (assetId, assetData) => {
    return await api.put(`/portfolio/${assetId}`, assetData);
  },

  
  
  
  deleteAsset: async (assetId) => {
    return await api.delete(`/portfolio/${assetId}`);
  },

  
  
  
  getSummary: async () => {
    return await api.get("/portfolio/summary");
  },

  
  
  
  getProfileSummary: async () => {
    return await api.get("/portfolio/profile-summary");
  },
};

export default portfolioService;