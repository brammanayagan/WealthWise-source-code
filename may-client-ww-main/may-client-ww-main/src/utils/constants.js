

export const APP_NAME = "WealthWise";

export const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const DEFAULT_PAGE = 1;

export const DEFAULT_LIMIT = 10;

export const ASSET_TYPES = [
  { value: "indian_stock", label: "Indian Stock" },
  { value: "us_stock", label: "US Stock" },
  { value: "indian_etf", label: "Indian ETF" },
  { value: "us_etf", label: "US ETF" },
  { value: "mutual_fund", label: "Mutual Fund" },
  { value: "gold", label: "Gold" },
  { value: "real_estate", label: "Real Estate" },
  { value: "fd", label: "Fixed Deposit" },
  { value: "bond", label: "Bond" },
  { value: "cash", label: "Cash" },
  { value: "post_office", label: "Post Office" },
  { value: "other", label: "Other" },
];

export const formatAssetType = (typeValue) => {
  const asset = ASSET_TYPES.find((a) => a.value === typeValue);
  return asset ? asset.label : typeValue;
};

export const AUTH_ROUTES = {
  LOGIN: "/login",
  REGISTER: "/register",
  DASHBOARD: "/dashboard",
  PORTFOLIO: "/portfolio",
};

export const SUMMARY_LABELS = {
  INVESTMENT: "Total Investment",
  CURRENT: "Current Value",
  PROFIT_LOSS: "Profit / Loss",
};

export const TOAST_DURATION = 3000;