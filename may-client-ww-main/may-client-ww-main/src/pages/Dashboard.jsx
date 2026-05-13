

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import portfolioService from "../services/portfolioService.js";

import SummaryCards from "../components/SummaryCards.jsx";
import ProfitLossChart from "../components/ProfitLossChart.jsx";
import DiversificationChart from "../components/DiversificationChart.jsx";
import Loader from "../components/Loader.jsx";

import { toast } from "react-hot-toast";

function Dashboard() {
  
  
  
  const [summary, setSummary] = useState(null);
  const [portfolioItems, setPortfolioItems] = useState([]);
  const [loading, setLoading] = useState(true);

  
  
  
  const fetchDashboardData = async () => {
    try {
      setLoading(true);

      
      const summaryRes = await portfolioService.getSummary();

      
      const portfolioRes = await portfolioService.getPortfolio();

      setSummary(summaryRes.data.data);

      setPortfolioItems(portfolioRes.data.data.items);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load dashboard");
    } finally {
      setLoading(false);
    }
  };

  
  
  
  useEffect(() => {
    fetchDashboardData();
  }, []);

  
  
  
  if (loading) {
    return <Loader />;
  }

  
  
  
  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Dashboard
            </h1>
            <p className="text-slate-500 mt-1">
              Welcome to your WealthWise portfolio overview
            </p>
          </div>

          <Link
            to="/portfolio/add"
            className="mt-4 md:mt-0 bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-medium hover:bg-indigo-700 transition-colors shadow-sm"
          >
            + Add Asset
          </Link>
        </div>

        {summary && <SummaryCards summary={summary} />}

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
            <h2 className="text-xl font-bold text-slate-900 mb-6">
              Portfolio Performance
            </h2>
            <ProfitLossChart portfolioItems={portfolioItems} />
          </div>

          <div className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-200">
            <h2 className="text-xl font-bold text-slate-900 mb-6">
              Asset Diversification
            </h2>
            <DiversificationChart portfolioItems={portfolioItems} />
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link
            to="/portfolio"
            className="inline-block bg-white border border-slate-300 text-slate-700 px-8 py-3 rounded-xl font-medium hover:bg-slate-50 transition-colors shadow-sm"
          >
            View Full Portfolio
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;