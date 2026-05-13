import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import portfolioService from "../services/portfolioService.js";
import { validatePortfolioAsset } from "../utils/validators.js";
import PortfolioForm from "../components/PortfolioForm.jsx";
import Loader from "../components/Loader.jsx";

import { toast } from "react-hot-toast";

function EditAsset() {
  const navigate = useNavigate();

  const { id } = useParams();

  const [formData, setFormData] = useState({
    assetType: "",
    assetName: "",
    quantity: "",
    buyPrice: "",
    currentPrice: "",
  });

  const [loading, setLoading] = useState(true);

  const [submitting, setSubmitting] = useState(false);

  const fetchAsset = async () => {
    try {
      const res = await portfolioService.getPortfolio(1, 1000);

      const asset = res.data.data.items.find((item) => item.id === id);

      if (!asset) {
        toast.error("Asset not found");

        navigate("/portfolio");

        return;
      }

      setFormData({
        assetType: asset.assetType,
        assetName: asset.assetName,
        quantity: asset.quantity,
        buyPrice: asset.buyPrice,
        currentPrice: asset.currentPrice,
      });
    } catch (err) {
      toast.error("Failed to load asset");

      navigate("/portfolio");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAsset();
  }, [id]);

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
      setSubmitting(true);

      const res = await portfolioService.updateAsset(id, {
        ...formData,
        quantity: Number(formData.quantity),
        buyPrice: Number(formData.buyPrice),
        currentPrice: Number(formData.currentPrice),
      });

      toast.success(res.data.message);

      navigate("/portfolio");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update asset");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex justify-center items-center px-4 py-12">
      <div className="w-full max-w-md bg-white p-10 rounded-2xl shadow-sm border border-slate-200">
        <h1 className="text-3xl font-bold tracking-tight text-center mb-10 text-slate-900">
          Edit Portfolio Asset
        </h1>

        <PortfolioForm
          formData={formData}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
          loading={submitting}
          buttonText={submitting ? "Updating..." : "Update Asset"}
        />
      </div>
    </div>
  );
}

export default EditAsset;
