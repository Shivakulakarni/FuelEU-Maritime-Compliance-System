import React, { useState, useEffect } from "react";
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
      <h1 className="text-3xl font-bold text-gray-800 dark:text-white">Banking & Surplus Manager</h1>
      <p className="text-gray-600 dark:text-gray-400">
        Manage compliance balance, bank surplus, and apply stored credits.
      </p>

      {/* INPUT CARD */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Ship Compliance Query</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">Ship ID</label>
            <input
              type="text"
              value={shipId}
              onChange={(e) => setShipId(e.target.value)}
              placeholder="e.g., SHIP001"
              className="w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">Year</label>
            <select
              value={year}
              onChange={(e) => setYear(parseInt(e.target.value))}
              className="w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
            >
              <option value={2024}>2024</option>
              <option value={2025}>2025</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={fetchCompliance}
              disabled={loading}
              className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded disabled:bg-gray-400"
            >
              {loading ? "Loading..." : "Fetch Compliance Data"}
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

      {/* COMPLIANCE SUMMARY */}
      {complianceData && (
        <>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Compliance Balance Summary</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="p-3 bg-gray-50 dark:bg-slate-700 rounded">
                <p className="text-sm text-gray-600 dark:text-gray-400">Ship ID</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">{complianceData.shipId}</p>
              </div>

              <div className="p-3 bg-gray-50 dark:bg-slate-700 rounded">
                <p className="text-sm text-gray-600 dark:text-gray-400">Year</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">{complianceData.year}</p>
              </div>

              <div className="p-3 bg-gray-50 dark:bg-slate-700 rounded">
                <p className="text-sm text-gray-600 dark:text-gray-400">Status</p>
                <p className={`text-lg font-semibold ${
                  complianceData.status === "SURPLUS" ? "text-green-600" : "text-red-600"
                }`}>
                  {complianceData.status}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="p-3 bg-gray-50 dark:bg-slate-700 rounded">
                <p className="text-sm text-gray-600 dark:text-gray-400">CB</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  {complianceData.cb.toFixed(2)}
                </p>
              </div>

              <div className="p-3 bg-gray-50 dark:bg-slate-700 rounded">
                <p className="text-sm text-gray-600 dark:text-gray-400">Target</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  {complianceData.target.toFixed(2)}
                </p>
              </div>

              <div className="p-3 bg-gray-50 dark:bg-slate-700 rounded">
                <p className="text-sm text-gray-600 dark:text-gray-400">Baseline</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  {complianceData.baseline.toFixed(2)}
                </p>
              </div>

              <div className="p-3 bg-gray-50 dark:bg-slate-700 rounded">
                <p className="text-sm text-gray-600 dark:text-gray-400">Actual</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  {complianceData.actual.toFixed(2)}
                </p>
              </div>
            </div>
          </div>

          {/* ADJUSTED CB */}
          {adjustedData && (
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white">
                Adjusted Compliance Balance
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-2">
                <strong>Adjusted CB:</strong> {adjustedData.adjustedCB.toFixed(2)} gCO₂e
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">{adjustedData.summary}</p>
            </div>
          )}

          {/* BANKING ACTIONS */}
          {complianceData.status === "SURPLUS" && (
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white">
                Bank Surplus
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                You have a surplus balance. Bank it for future use (up to 3 years).
              </p>

              <div className="flex gap-3">
                <input
                  type="number"
                  value={bankAmount}
                  onChange={(e) => setBankAmount(e.target.value)}
                  placeholder="Amount to bank"
                  className="flex-1 px-3 py-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
                />
                <button
                  onClick={handleBank}
                  disabled={loading}
                  className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded disabled:bg-gray-400"
                >
                  Bank
                </button>
              </div>
            </div>
          )}

          {/* APPLY BANKED */}
          {adjustedData?.bankedAmount > 0 && (
            <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow-md">
              <h2 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white">
                Apply Banked Credits
              </h2>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                Available: <strong>{adjustedData.bankedAmount.toFixed(2)} gCO₂e</strong>
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Apply banked credits to offset deficits.
              </p>

              <div className="flex gap-3">
                <input
                  type="number"
                  value={applyAmount}
                  onChange={(e) => setApplyAmount(e.target.value)}
                  placeholder="Amount to apply"
                  className="flex-1 px-3 py-2 rounded border border-gray-300 dark:border-gray-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white"
                />
                <button
                  onClick={handleApply}
                  disabled={loading}
                  className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded disabled:bg-gray-400"
                >
                  Apply
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default BankingPage;
