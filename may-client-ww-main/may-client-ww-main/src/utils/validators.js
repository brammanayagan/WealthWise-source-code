

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  return emailRegex.test(email);
};

export const validatePassword = (password) => {
  
  return password && password.length >= 6;
};

export const validateName = (name) => {
  return name && name.trim().length >= 2;
};

export const validatePortfolioAsset = (assetData) => {
  const { assetType, assetName, quantity, buyPrice, currentPrice } = assetData;

  if (!assetType || !assetName) {
    return {
      valid: false,
      message: "Asset type and asset name are required",
    };
  }

  if (quantity == null || quantity <= 0) {
    return {
      valid: false,
      message: "Quantity must be greater than 0",
    };
  }

  if (buyPrice == null || buyPrice < 0) {
    return {
      valid: false,
      message: "Buy price must be valid",
    };
  }

  if (currentPrice == null || currentPrice < 0) {
    return {
      valid: false,
      message: "Current price must be valid",
    };
  }

  return {
    valid: true,
    message: "Validation successful",
  };
};