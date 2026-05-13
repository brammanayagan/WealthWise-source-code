

import { useEffect, useState } from "react";
import portfolioService from "../services/portfolioService.js";
import Loader from "../components/Loader.jsx";
import { toast } from "react-hot-toast";
import formatCurrency from "../utils/formatCurrency.js";
import { formatAssetType } from "../utils/constants.js";

function ProfileSummary() {
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProfileSummary = async () => {
    try {
      setLoading(true);
      const res = await portfolioService.getProfileSummary();
      setProfileData(res.data.data);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load profile summary");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfileSummary();
  }, []);

  if (loading) return <Loader />;

  if (!profileData) return <div className="text-center p-8">No Data</div>;

  const {
    user,
    totalAssets,
    totalInvestment,
    currentValue,
    profitLoss,
    diversification,
    largestHolding,
  } = profileData;

  const isProfit = profitLoss >= 0;

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Profile Summary
          </h1>
          <p className="text-slate-500 mt-1">
            Detailed analytics and portfolio breakdown for {user.name}
          </p>
        </div>

        <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200 flex items-center gap-6">
          <div className="w-20 h-20 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 text-3xl font-bold">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900">{user.name}</h2>
            <p className="text-slate-500">{user.email}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <p className="text-sm font-medium text-slate-500 mb-1">Total Net Worth</p>
            <p className="text-2xl font-bold text-slate-900">{formatCurrency(currentValue)}</p>
          </div>
          
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <p className="text-sm font-medium text-slate-500 mb-1">Total Investment</p>
            <p className="text-2xl font-bold text-slate-900">{formatCurrency(totalInvestment)}</p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <p className="text-sm font-medium text-slate-500 mb-1">Profit / Loss</p>
            <p className={`text-2xl font-bold ${isProfit ? 'text-emerald-600' : 'text-rose-600'}`}>
              {isProfit ? '+' : ''}{formatCurrency(profitLoss)}
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <p className="text-sm font-medium text-slate-500 mb-1">Total Assets</p>
            <p className="text-2xl font-bold text-slate-900">{totalAssets}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900 mb-6">Asset Allocation Breakdown</h3>
            {Object.keys(diversification).length > 0 ? (
              <div className="space-y-4">
                {Object.entries(diversification)
                  .sort(([, a], [, b]) => b - a)
                  .map(([type, value]) => {
                    const percentage = currentValue > 0 ? ((value / currentValue) * 100).toFixed(1) : 0;
                    return (
                      <div key={type} className="flex justify-between items-center p-3 hover:bg-slate-50 rounded-xl transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
                          <span className="font-medium text-slate-700">{formatAssetType(type)}</span>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-slate-900">{formatCurrency(value)}</p>
                          <p className="text-xs text-slate-500">{percentage}%</p>
                        </div>
                      </div>
                    );
                })}
              </div>
            ) : (
              <p className="text-slate-500">No assets allocated yet.</p>
            )}
          </div>

          <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-center text-center">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 text-2xl mb-4 mx-auto">
              🏆
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">Largest Holding</h3>
            {largestHolding ? (
              <p className="text-3xl font-bold text-indigo-600">{largestHolding}</p>
            ) : (
              <p className="text-slate-500">No holdings found.</p>
            )}
            <p className="text-slate-500 mt-4 text-sm max-w-sm mx-auto">
              This asset contributes the most to your current portfolio net worth.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default ProfileSummary;