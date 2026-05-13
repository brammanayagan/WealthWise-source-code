

import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import portfolioService from "../services/portfolioService.js";

import PortfolioTable from "../components/PortfolioTable.jsx";
import Pagination from "../components/Pagination.jsx";
import Loader from "../components/Loader.jsx";

import { ASSET_TYPES, DEFAULT_LIMIT } from "../utils/constants.js";

import { toast } from "react-hot-toast";

function Portfolio() {
  
  
  
  const [portfolioItems, setPortfolioItems] = useState([]);

  const [loading, setLoading] = useState(true);

  const [page, setPage] = useState(1);

  const [totalItems, setTotalItems] = useState(0);

  const [selectedType, setSelectedType] = useState("");

  
  
  
  const fetchPortfolio = async () => {
    try {
      setLoading(true);

      const res = await portfolioService.getPortfolio(
        page,
        DEFAULT_LIMIT,
        selectedType,
      );

      setPortfolioItems(res.data.data.items);

      setTotalItems(res.data.data.total);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load portfolio");
    } finally {
      setLoading(false);
    }
  };

  
  
  
  useEffect(() => {
    fetchPortfolio();
  }, [page, selectedType]);

  
  
  
  const handleDelete = async (assetId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this asset?",
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const res = await portfolioService.deleteAsset(assetId);

      toast.success(res.data.message);

      fetchPortfolio();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete asset");
    }
  };

  
  
  
  const handleFilterChange = (e) => {
    setSelectedType(e.target.value);

    setPage(1);
  };

  
  
  
  if (loading) {
    return <Loader />;
  }

  
  
  
  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Portfolio
            </h1>

            <p className="text-slate-500 mt-1">Manage your investment assets</p>
          </div>

          <Link
            to="/portfolio/add"
            className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-medium hover:bg-indigo-700 transition-colors shadow-sm"
          >
            + Add Asset
          </Link>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 mb-8 flex flex-col md:flex-row gap-4 items-center">
          <label className="font-medium text-slate-700">
            Filter by Asset Type:
          </label>

          <select
            value={selectedType}
            onChange={handleFilterChange}
            className="bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 rounded-xl px-4 py-2 outline-none transition-all duration-300 text-slate-700"
          >
            <option value="">All</option>

            {ASSET_TYPES.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        <PortfolioTable portfolioItems={portfolioItems} onDelete={handleDelete} />

        <div className="mt-8">
          <Pagination
            currentPage={page}
            totalItems={totalItems}
            itemsPerPage={DEFAULT_LIMIT}
            onPageChange={setPage}
          />
        </div>
      </div>
    </div>
  );
}

export default Portfolio;