

import mongoose from "mongoose";

const portfolioSchema = new mongoose.Schema(
  {
    
    
    
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    
    
    
    assetType: {
      type: String,
      required: [true, "Asset type is required"],
      trim: true,
      enum: [
        "indian_stock",
        "us_stock",
        "indian_etf",
        "us_etf",
        "mutual_fund",
        "gold",
        "real_estate",
        "fd",
        "bond",
        "cash",
        "post_office",
        "other",
      ],
    },

    
    
    
    assetName: {
      type: String,
      required: [true, "Asset name is required"],
      trim: true,
    },

    
    
    
    quantity: {
      type: Number,
      required: [true, "Quantity is required"],
      min: 0,
    },

    
    
    
    buyPrice: {
      type: Number,
      required: [true, "Buy price is required"],
      min: 0,
    },

    
    
    
    currentPrice: {
      type: Number,
      required: [true, "Current price is required"],
      min: 0,
    },

    
    
    
    currency: {
      type: String,
      default: "INR",
      trim: true,
    },
  },

  
  
  
  {
    timestamps: true,
  },
);

const Portfolio = mongoose.models.Portfolio || mongoose.model("Portfolio", portfolioSchema);

export default Portfolio;