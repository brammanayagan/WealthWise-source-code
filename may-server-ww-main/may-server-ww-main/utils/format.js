

export const formatPortfolio = (item) => {
  return {
    id: item._id,

    assetType: item.assetType,

    assetName: item.assetName,

    quantity: item.quantity,

    buyPrice: item.buyPrice,

    currentPrice: item.currentPrice,

    currency: item.currency,

    createdAt: item.createdAt,

    updatedAt: item.updatedAt,
  };
};