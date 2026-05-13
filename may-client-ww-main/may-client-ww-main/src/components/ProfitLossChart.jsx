

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

import formatCurrency from "../utils/formatCurrency.js";

const COLORS = [
  "#2563eb", 
  "#16a34a", 
  "#dc2626", 
  "#9333ea", 
  "#f59e0b", 
  "#0ea5e9", 
];

function ProfitLossChart({ portfolioItems }) {
  
  
  
  if (!portfolioItems || portfolioItems.length === 0) {
    return (
      <div className="text-center py-10 text-slate-500">
        No portfolio data available
      </div>
    );
  }

  
  
  
  const chartData = portfolioItems.map((item) => ({
    name: item.assetName,
    value: item.quantity * item.currentPrice,
  }));

  
  
  
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 border border-slate-200 rounded-xl shadow-sm">
          <p className="font-semibold">{payload[0].name}</p>

          <p className="text-slate-900 font-bold mt-1">{formatCurrency(payload[0].value)}</p>
        </div>
      );
    }

    return null;
  };

  
  
  
  return (
    <div className="w-full h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            outerRadius={130}
            fill="#8884d8"
            dataKey="value"
            label
          >
            {chartData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip content={<CustomTooltip />} />

          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default ProfitLossChart;