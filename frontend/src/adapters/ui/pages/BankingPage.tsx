import React, { useState } from "react";
import apiService from "../../infrastructure/apiClient";

export const BankingPage: React.FC = () => {
  const [shipId, setShipId] = useState("");
  const [year, setYear] = useState(2024);
  const [complianceData, setComplianceData] = useState<any>(null);
  const [adjustedData, setAdjustedData] = useState<any>(null);
  const [bankAmount, setBankAmount] = useState("");
  const [applyAmount, setApplyAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fetchCompliance = async () => {
    if (!shipId.trim()) {
      setError("Please enter a ship ID");
      return;
    }
    try {
      setLoading(true);
      setError("");
      setSuccess("");
      const cb = await apiService.getComplianceBalance(shipId, year);
      const adjusted = await apiService.getAdjustedCB(shipId, year);
      setComplianceData(cb);
      setAdjustedData(adjusted);
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to fetch compliance data");
    } finally {
      setLoading(false);
    }
  };

  const handleBank = async () => {
    const amount = parseFloat(bankAmount);
    if (!bankAmount || isNaN(amount) || amount <= 0) {
      setError("Please enter a valid positive amount");
      return;
    }
    if (amount > complianceData.cb) {
      setError(
        `Cannot bank more than available balance (${complianceData.cb.toFixed(
          2
        )} gCO₂e)`
      );
      return;
    }
    try {
      setLoading(true);
      setError("");
      await apiService.bankSurplus(shipId, year, amount);
      setSuccess(`Successfully banked ${amount.toFixed(2)} gCO₂e`);
      setBankAmount("");
      await fetchCompliance();
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to bank surplus");
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async () => {
    const amount = parseFloat(applyAmount);
    const available = adjustedData?.bankedAmount || 0;
    if (!applyAmount || isNaN(amount) || amount <= 0) {
      setError("Please enter a valid positive amount");
      return;
    }
    if (amount > available) {
      setError(
        `Cannot apply more than available banked amount (${available.toFixed(
          2
        )} gCO₂e)`
      );
      return;
    }
    try {
      setLoading(true);
      setError("");
      await apiService.applySurplus(shipId, year, amount);
      setSuccess(`Successfully applied ${amount.toFixed(2)} gCO₂e`);
      setApplyAmount("");
      await fetchCompliance();
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to apply surplus");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Gradient */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent mb-4">
          Banking & Surplus Management
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-300">
          Manage compliance surplus banking and borrowing for your fleet
        </p>
      </div>

      {/* Search Card with Gradient Background */}
      <div className="bg-gradient-to-br from-white to-blue-50 dark:from-slate-800 dark:to-slate-900 p-8 rounded-2xl shadow-xl mb-8 border border-blue-100 dark:border-blue-900">
        <h2 className="text-2xl font-semibold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent mb-6">
          Search Compliance Data
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Ship ID</label>
            <input
              type="text"
              value={shipId}
              onChange={(e) => setShipId(e.target.value)}
              placeholder="e.g., SHIP001"
              className="w-full px-4 py-3 border-2 border-blue-200 dark:border-blue-800 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Year</label>
            <select
              value={year}
              onChange={(e) => setYear(parseInt(e.target.value))}
              className="w-full px-4 py-3 border-2 border-blue-200 dark:border-blue-800 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-slate-700 dark:text-white transition-all"
            >
              <option value={2024}>2024</option>
              <option value={2025}>2025</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={fetchCompliance}
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-6 py-3 rounded-xl font-medium shadow-lg hover:shadow-xl transition-all disabled:from-slate-400 disabled:to-slate-500"
            >
              {loading ? "Fetching..." : "Fetch Compliance"}
            </button>
          </div>
        </div>
      </div>

      {/* ERROR */}
      {error && (
        <div className="p-4 bg-red-100 text-red-700 border border-red-400 rounded">
          {error}
        </div>
      )}

      {/* SUCCESS */}
      {success && (
        <div className="p-4 bg-green-100 text-green-700 border border-green-400 rounded">
          {success}
        </div>
      )}

      {/* Compliance Results with Gradient Cards */}
      {complianceData && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Compliance Balance Card */}
            <div className="bg-gradient-to-br from-white to-green-50 dark:from-slate-800 dark:to-green-900/20 p-8 rounded-2xl shadow-xl border border-green-100 dark:border-green-900">
              <h3 className="text-xl font-semibold bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent mb-6">
                Compliance Balance (CB)
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-700 dark:to-slate-600 rounded-xl">
                  <span className="text-slate-600 dark:text-slate-300">Ship ID:</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{complianceData.shipId}</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-700 dark:to-slate-600 rounded-xl">
                  <span className="text-slate-600 dark:text-slate-300">Year:</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{complianceData.year}</span>
                </div>
                <div className={`flex justify-between items-center p-6 rounded-xl shadow-lg ${
                  complianceData.cb >= 0
                    ? 'bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/30 dark:to-emerald-900/30'
                    : 'bg-gradient-to-r from-red-50 to-orange-50 dark:from-red-900/30 dark:to-orange-900/30'
                }`}>
                  <span className="text-slate-600 dark:text-slate-300 font-medium">CB (gCO₂eq):</span>
                  <span className={`text-3xl font-bold ${
                    complianceData.cb >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                  }`}>
                    {complianceData.cb.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-700 dark:to-slate-600 rounded-xl">
                  <span className="text-slate-600 dark:text-slate-300">Status:</span>
                  <span className={`px-4 py-2 rounded-full text-sm font-bold shadow-md ${
                    complianceData.status === 'SURPLUS'
                      ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
                      : 'bg-gradient-to-r from-red-500 to-orange-500 text-white'
                  }`}>
                    {complianceData.status}
                  </span>
                </div>
              </div>
            </div>

            {/* Intensity Details Card */}
            <div className="bg-gradient-to-br from-white to-blue-50 dark:from-slate-800 dark:to-blue-900/20 p-8 rounded-2xl shadow-xl border border-blue-100 dark:border-blue-900">
              <h3 className="text-xl font-semibold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent mb-6">
                GHG Intensity Details
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/30 dark:to-cyan-900/30 rounded-xl">
                  <span className="text-slate-600 dark:text-slate-300">Target Intensity:</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {complianceData.target.toFixed(2)} gCO₂eq/MJ
                  </span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/30 dark:to-cyan-900/30 rounded-xl">
                  <span className="text-slate-600 dark:text-slate-300">Baseline Intensity:</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {complianceData.baseline.toFixed(2)} gCO₂eq/MJ
                  </span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/30 dark:to-cyan-900/30 rounded-xl">
                  <span className="text-slate-600 dark:text-slate-300">Actual Intensity:</span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {complianceData.actual.toFixed(2)} gCO₂eq/MJ
                  </span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30 rounded-xl shadow-md">
                  <span className="text-slate-600 dark:text-slate-300 font-medium">Reduction Required:</span>
                  <span className="font-bold text-xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    {((1 - complianceData.target / complianceData.baseline) * 100).toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Adjusted CB with Gradient */}
          {adjustedData && (
            <div className="bg-gradient-to-br from-white to-cyan-50 dark:from-slate-800 dark:to-cyan-900/20 p-8 rounded-2xl shadow-xl border border-cyan-100 dark:border-cyan-900 mb-8">
              <h2 className="text-xl font-semibold bg-gradient-to-r from-cyan-600 to-blue-500 bg-clip-text text-transparent mb-4">
                Adjusted Compliance Balance
              </h2>
              <div className="p-4 bg-gradient-to-r from-cyan-50 to-blue-50 dark:from-cyan-900/30 dark:to-blue-900/30 rounded-xl mb-3">
                <p className="text-slate-700 dark:text-slate-300 mb-2">
                  <strong>Adjusted CB:</strong> <span className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">{adjustedData.adjustedCB.toFixed(2)}</span> gCO₂e
                </p>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400">{adjustedData.summary}</p>
            </div>
          )}

          {/* Banking Actions with Gradient Styling */}
          <div className="bg-gradient-to-br from-white to-purple-50 dark:from-slate-800 dark:to-purple-900/20 p-8 rounded-2xl shadow-xl border border-purple-100 dark:border-purple-900 mb-8">
            <h3 className="text-xl font-semibold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent mb-6">
              Banking Actions
            </h3>
            
            {complianceData.status === "SURPLUS" && (
              <div className="mb-6">
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                  You have a surplus balance. Bank it for future use (up to 3 years).
                </p>
                <div className="flex gap-3">
                  <input
                    type="number"
                    value={bankAmount}
                    onChange={(e) => setBankAmount(e.target.value)}
                    placeholder="Amount to bank"
                    className="flex-1 px-4 py-3 border-2 border-purple-200 dark:border-purple-800 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-slate-700 dark:text-white transition-all"
                  />
                  <button
                    onClick={handleBank}
                    disabled={loading}
                    className="px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all disabled:from-slate-400 disabled:to-slate-500"
                  >
                    Bank Surplus
                  </button>
                </div>
              </div>
            )}

            {adjustedData?.bankedAmount > 0 && (
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                  Available: <strong className="text-slate-900 dark:text-white">{adjustedData.bankedAmount.toFixed(2)} gCO₂e</strong>
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                  Apply banked credits to offset deficits.
                </p>
                <div className="flex gap-3">
                  <input
                    type="number"
                    value={applyAmount}
                    onChange={(e) => setApplyAmount(e.target.value)}
                    placeholder="Amount to apply"
                    className="flex-1 px-4 py-3 border-2 border-purple-200 dark:border-purple-800 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-slate-700 dark:text-white transition-all"
                  />
                  <button
                    onClick={handleApply}
                    disabled={loading}
                    className="px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all disabled:from-slate-400 disabled:to-slate-500"
                  >
                    Apply Credits
                  </button>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default BankingPage;
