

import Portfolio from "../models/portfolioModel.js";

import { success, error } from "../utils/response.js";

import { formatPortfolio } from "../utils/format.js";

export const createPortfolio = async (req, res) => {
  try {
    const {
      assetType,
      assetName,
      quantity,
      buyPrice,
      currentPrice,
      currency = "INR",
    } = req.body;

    
    
    
    if (
      !assetType ||
      !assetName ||
      quantity == null ||
      buyPrice == null ||
      currentPrice == null
    ) {
      return error(res, "All portfolio fields are required", 400);
    }

    
    
    
    const portfolio = await Portfolio.create({
      userId: req.user._id,
      assetType,
      assetName,
      quantity,
      buyPrice,
      currentPrice,
      currency,
    });

    return success(
      res,
      formatPortfolio(portfolio),
      "Portfolio asset created successfully",
    );
  } catch (err) {
    return error(res, err.message, 500);
  }
};

export const getPortfolio = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;

    const limit = parseInt(req.query.limit) || 10;

    const skip = (page - 1) * limit;

    
    
    
    const filter = {
      userId: req.user._id,
    };

    if (req.query.type) {
      filter.assetType = req.query.type;
    }

    
    
    
    const portfolioItems = await Portfolio.find(filter)
      .sort({
        createdAt: -1,
      })
      .skip(skip)
      .limit(limit);

    const total = await Portfolio.countDocuments(filter);

    return success(
      res,
      {
        items: portfolioItems.map(formatPortfolio),
        total,
        page,
        limit,
      },
      "Portfolio fetched successfully",
    );
  } catch (err) {
    return error(res, err.message, 500);
  }
};

export const updatePortfolio = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!portfolio) {
      return error(res, "Portfolio asset not found", 404);
    }

    
    
    
    portfolio.assetType = req.body.assetType || portfolio.assetType;

    portfolio.assetName = req.body.assetName || portfolio.assetName;

    portfolio.quantity = req.body.quantity ?? portfolio.quantity;

    portfolio.buyPrice = req.body.buyPrice ?? portfolio.buyPrice;

    portfolio.currentPrice = req.body.currentPrice ?? portfolio.currentPrice;

    portfolio.currency = req.body.currency || portfolio.currency;

    const updatedPortfolio = await portfolio.save();

    return success(
      res,
      formatPortfolio(updatedPortfolio),
      "Portfolio asset updated successfully",
    );
  } catch (err) {
    return error(res, err.message, 500);
  }
};

export const deletePortfolio = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!portfolio) {
      return error(res, "Portfolio asset not found", 404);
    }

    await portfolio.deleteOne();

    return success(res, null, "Portfolio asset deleted successfully");
  } catch (err) {
    return error(res, err.message, 500);
  }
};

export const getPortfolioSummary = async (req, res) => {
  try {
    const portfolioItems = await Portfolio.find({
      userId: req.user._id,
    });

    let totalInvestment = 0;
    let currentValue = 0;

    const diversification = {};

    portfolioItems.forEach((item) => {
      const invested = item.quantity * item.buyPrice;

      const current = item.quantity * item.currentPrice;

      totalInvestment += invested;

      currentValue += current;

      
      
      
      if (diversification[item.assetType]) {
        diversification[item.assetType] += current;
      } else {
        diversification[item.assetType] = current;
      }
    });

    const profitLoss = currentValue - totalInvestment;

    return success(
      res,
      {
        totalInvestment,
        currentValue,
        profitLoss,
        diversification,
      },
      "Portfolio summary fetched successfully",
    );
  } catch (err) {
    return error(res, err.message, 500);
  }
};

export const getProfileSummary = async (req, res) => {
  try {
    const portfolioItems = await Portfolio.find({
      userId: req.user._id,
    });

    let totalInvestment = 0;
    let currentValue = 0;

    const diversification = {};

    let largestHolding = null;
    let maxValue = 0;

    portfolioItems.forEach((item) => {
      const invested = item.quantity * item.buyPrice;

      const current = item.quantity * item.currentPrice;

      totalInvestment += invested;

      currentValue += current;

      if (diversification[item.assetType]) {
        diversification[item.assetType] += current;
      } else {
        diversification[item.assetType] = current;
      }

      if (current > maxValue) {
        maxValue = current;

        largestHolding = item.assetName;
      }
    });

    return success(
      res,
      {
        user: {
          name: req.user.name,
          email: req.user.email,
        },
        totalAssets: portfolioItems.length,
        totalInvestment,
        currentValue,
        profitLoss: currentValue - totalInvestment,
        diversification,
        largestHolding,
      },
      "Profile summary fetched successfully",
    );
  } catch (err) {
    return error(res, err.message, 500);
  }
};