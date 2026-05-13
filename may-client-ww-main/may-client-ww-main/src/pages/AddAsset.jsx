import { useState } from "react";
import { useNavigate } from "react-router-dom";

import PortfolioForm from "../components/PortfolioForm.jsx";
import portfolioService from "../services/portfolioService.js";
import { validatePortfolioAsset } from "../utils/validators.js";
import { toast } from "react-hot-toast";

function AddAsset() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    assetType: "",
    assetName: "",
    quantity: "",
    buyPrice: "",
    currentPrice: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validation = validatePortfolioAsset({
      ...formData,
      quantity: Number(formData.quantity),
      buyPrice: Number(formData.buyPrice),
      currentPrice: Number(formData.currentPrice),
    });

    if (!validation.valid) {
      toast.error(validation.message);
      return;
    }

    try {
      setLoading(true);

      const res = await portfolioService.createAsset({
        ...formData,
        quantity: Number(formData.quantity),
        buyPrice: Number(formData.buyPrice),
        currentPrice: Number(formData.currentPrice),
      });

      toast.success(res.data.message);

      navigate("/portfolio");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to add asset");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex justify-center items-center px-4 py-12">
      <div className="w-full max-w-md bg-white p-10 rounded-2xl shadow-sm border border-slate-200">
        <h1 className="text-3xl font-bold tracking-tight text-center mb-10 text-slate-900">
          Add Portfolio Asset
        </h1>

        <PortfolioForm
          formData={formData}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
          loading={loading}
          buttonText={loading ? "Adding Asset..." : "Add Asset"}
        />
      </div>
    </div>
  );
}

export default AddAsset;
