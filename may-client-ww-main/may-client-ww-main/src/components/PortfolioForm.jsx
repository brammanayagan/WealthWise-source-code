

import { ASSET_TYPES } from "../utils/constants.js";

function PortfolioForm({
  formData,
  handleChange,
  handleSubmit,
  loading,
  buttonText = "Save Asset",
}) {
  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block mb-2 font-medium text-slate-700">
          Asset Type
        </label>

        <select
          name="assetType"
          value={formData.assetType}
          onChange={handleChange}
          className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 rounded-xl px-4 py-3 outline-none transition-all duration-300 text-slate-700"
        >
          <option value="">Select Asset Type</option>

          {ASSET_TYPES.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block mb-2 font-medium text-slate-700">
          Asset Name
        </label>

        <input
          type="text"
          name="assetName"
          value={formData.assetName}
          onChange={handleChange}
          placeholder="Enter asset name"
          className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 rounded-xl px-4 py-3 outline-none transition-all duration-300 text-slate-700"
        />
      </div>

      <div>
        <label className="block mb-2 font-medium text-slate-700">Quantity</label>

        <input
          type="number"
          name="quantity"
          value={formData.quantity}
          onChange={handleChange}
          placeholder="Enter quantity"
          className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 rounded-xl px-4 py-3 outline-none transition-all duration-300 text-slate-700"
        />
      </div>

      <div>
        <label className="block mb-2 font-medium text-slate-700">
          Buy Price
        </label>

        <input
          type="number"
          name="buyPrice"
          value={formData.buyPrice}
          onChange={handleChange}
          placeholder="Enter buy price"
          className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 rounded-xl px-4 py-3 outline-none transition-all duration-300 text-slate-700"
        />
      </div>

      <div>
        <label className="block mb-2 font-medium text-slate-700">
          Current Price
        </label>

        <input
          type="number"
          name="currentPrice"
          value={formData.currentPrice}
          onChange={handleChange}
          placeholder="Enter current price"
          className="w-full bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 rounded-xl px-4 py-3 outline-none transition-all duration-300 text-slate-700"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-50 mt-4"
      >
        {loading ? "Processing..." : buttonText}
      </button>
    </form>
  );
}

export default PortfolioForm;