

import { Link } from "react-router-dom";

import formatCurrency from "../utils/formatCurrency.js";
import { formatAssetType } from "../utils/constants.js";

function PortfolioTable({ portfolioItems, onDelete }) {
  
  
  
  if (!portfolioItems || portfolioItems.length === 0) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-12 text-center text-slate-500 font-medium">
        No portfolio assets found
      </div>
    );
  }

  
  
  
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead className="border-b border-slate-200 bg-slate-50/50">
          <tr>
            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600 tracking-wide">Asset Type</th>

            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600 tracking-wide">Asset Name</th>

            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600 tracking-wide">Quantity</th>

            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600 tracking-wide">Buy Price</th>

            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600 tracking-wide">Current Price</th>

            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600 tracking-wide">Current Value</th>

            <th className="px-6 py-4 text-left text-sm font-semibold text-slate-600 tracking-wide">Profit / Loss</th>

            <th className="px-6 py-4 text-center text-sm font-semibold text-slate-600 tracking-wide">Actions</th>
          </tr>
        </thead>

        <tbody>
          {portfolioItems.map((item) => {
            const currentValue = item.quantity * item.currentPrice;

            const investment = item.quantity * item.buyPrice;

            const profitLoss = currentValue - investment;

            return (
              <tr key={item.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors text-sm">
                <td className="px-6 py-4 text-slate-700 font-medium">{formatAssetType(item.assetType)}</td>

                <td className="px-6 py-4 text-slate-700 font-medium">{item.assetName}</td>

                <td className="px-6 py-4 text-slate-700">{item.quantity}</td>

                <td className="px-6 py-4 text-slate-700">{formatCurrency(item.buyPrice)}</td>

                <td className="px-6 py-4 text-slate-700">
                  {formatCurrency(item.currentPrice)}
                </td>

                <td className="px-6 py-4 font-semibold text-slate-900">
                  {formatCurrency(currentValue)}
                </td>

                <td
                  className={`px-6 py-4 font-bold ${
                    profitLoss >= 0 ? "text-emerald-600" : "text-rose-600"
                  }`}
                >
                  {formatCurrency(profitLoss)}
                </td>

                <td className="px-6 py-4 flex justify-center gap-2">
                  <Link
                    to={`/portfolio/edit/${item.id}`}
                    className="bg-white border border-slate-300 text-slate-700 px-3 py-1.5 rounded-lg hover:bg-slate-50 transition-colors shadow-sm text-xs font-semibold"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => onDelete(item.id)}
                    className="bg-white border border-rose-200 text-rose-600 px-3 py-1.5 rounded-lg hover:bg-rose-50 transition-colors shadow-sm text-xs font-semibold"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default PortfolioTable;