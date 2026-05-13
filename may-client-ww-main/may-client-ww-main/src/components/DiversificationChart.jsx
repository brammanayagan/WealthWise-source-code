

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

import formatCurrency from "../utils/formatCurrency.js";
import { formatAssetType } from "../utils/constants.js";

const COLORS = [
  "#2563eb", 
  "#16a34a", 
  "#dc2626", 
  "#9333ea", 
  "#f59e0b", 
  "#0ea5e9", 
  "#ec4899", 
  "#14b8a6", 
  "#f97316", 
  "#8b5cf6", 
  "#64748b", 
];

function DiversificationChart({ portfolioItems }) {
  
  
  
  if (!portfolioItems || portfolioItems.length === 0) {
    return (
      <div className="text-center py-10 text-slate-500">
        No portfolio data available
      </div>
    );
  }

  
  
  
  const typeMap = {};
  portfolioItems.forEach((item) => {
    const value = item.quantity * item.currentPrice;
    const typeLabel = formatAssetType(item.assetType);
    if (typeMap[typeLabel]) {
      typeMap[typeLabel] += value;
    } else {
      typeMap[typeLabel] = value;
    }
  });

  const chartData = Object.keys(typeMap).map((key) => ({
    name: key,
    value: typeMap[key],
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
            innerRadius={80}
            outerRadius={130}
            fill="#8884d8"
            paddingAngle={5}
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

export default DiversificationChart;