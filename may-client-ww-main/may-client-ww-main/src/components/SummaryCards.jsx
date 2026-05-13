

import formatCurrency from "../utils/formatCurrency.js";

function SummaryCards({ summary }) {
  
  
  
  const { totalInvestment, currentValue, profitLoss } = summary;

  
  
  
  const profitLossColor = profitLoss >= 0 ? "text-emerald-600" : "text-rose-600";

  
  
  
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">
          Total Investment
        </h3>

        <p className="text-3xl font-bold tracking-tight text-slate-900">
          {formatCurrency(totalInvestment)}
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">
          Current Value
        </h3>

        <p className="text-3xl font-bold tracking-tight text-slate-900">
          {formatCurrency(currentValue)}
        </p>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">
          Profit / Loss
        </h3>

        <p className={`text-3xl font-bold tracking-tight ${profitLossColor}`}>
          {formatCurrency(profitLoss)}
        </p>
      </div>
    </div>
  );
}

export default SummaryCards;