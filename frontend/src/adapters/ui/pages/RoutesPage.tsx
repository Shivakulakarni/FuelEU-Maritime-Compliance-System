import React, { useState, useEffect } from "react";
import { FaFileExport, FaPrint, FaDownload } from "react-icons/fa";
import apiService from "../../infrastructure/apiClient";
import { Route } from "../../../core/domain/entities";
import { exportRoutesToCSV, generatePrintableReport, exportToJSON } from "../../../utils/exportUtils";
import { apiWithRetry, formatApiError } from "../../../utils/apiHelpers";
import { useToast } from "../context/ToastContext";

export const RoutesPage: React.FC = () => {
  const { showToast } = useToast();
  const [routes, setRoutes] = useState<Route[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({
    vesselType: "",
    fuelType: "",
    year: 2024,
  });

  useEffect(() => {
    fetchRoutes();
  }, []);

  const fetchRoutes = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await apiWithRetry(() => apiService.getRoutes(filters), { maxRetries: 2 });
      if (Array.isArray(data)) {
        setRoutes(data);
      } else {
        setRoutes([]);
      }
    } catch (err: any) {
      const errorMsg = formatApiError(err);
      setError(errorMsg);
      setRoutes([]);
      showToast(errorMsg, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleExportCSV = () => {
    if (routes.length === 0) {
      showToast("No data to export", "error");
      return;
    }
    exportRoutesToCSV(routes);
    showToast("✅ Routes exported to CSV successfully!", "success");
  };

  const handleExportJSON = () => {
    if (routes.length === 0) {
      showToast("No data to export", "error");
      return;
    }
    exportToJSON(routes, `routes_${new Date().toISOString().split('T')[0]}`);
    showToast("✅ Routes exported to JSON successfully!", "success");
  };

  const handlePrint = () => {
    if (routes.length === 0) {
      showToast("No data to print", "error");
      return;
    }
    const printData = routes.map(r => ({
      'Route ID': r.routeId,
      'Vessel Type': r.vesselType,
      'Fuel Type': r.fuelType,
      'Distance (nm)': r.distance,
      'Fuel Consumption': r.fuelConsumption.toFixed(2),
      'GHG Intensity': r.ghgIntensity.toFixed(2),
      'Total Emissions': r.totalEmissions.toFixed(2),
      'Status': r.ghgIntensity <= 89.34 ? '✅ Compliant' : '⚠️ At Risk'
    }));
    generatePrintableReport('Routes Compliance Report', printData);
  };

  const setAsBaseline = async (id: string) => {
    try {
      await apiService.setBaseline(id);
      fetchRoutes();
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to set baseline");
    }
  };

  const compliantCount = Array.isArray(routes)
    ? routes.filter((r) => r.ghgIntensity <= 89.34).length
    : 0;
  const atRiskCount = Array.isArray(routes)
    ? routes.filter((r) => r.ghgIntensity > 89.34).length
    : 0;
  const avgIntensity =
    Array.isArray(routes) && routes.length > 0
      ? (routes.reduce((sum, r) => sum + r.ghgIntensity, 0) / routes.length).toFixed(1)
      : "N/A";

  return (
    <div className="space-y-5">

      {/* HERO */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-700 to-cyan-600 rounded-2xl shadow-xl p-8 text-white border border-blue-800">
        <h2 className="text-4xl font-extrabold tracking-wide flex items-center gap-3">
          🚢 Routes Management
        </h2>
        <p className="text-lg opacity-90 mt-2">
          Monitor and manage shipping routes compliance with FuelEU regulations
        </p>
      </div>

      {/* EXPORT BUTTONS */}
      <div className="flex justify-end gap-3">
        <button
          onClick={handleExportCSV}
          disabled={loading || routes.length === 0}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-semibold disabled:opacity-50 transition"
          title="Export to CSV"
        >
          <FaFileExport /> CSV
        </button>
        <button
          onClick={handleExportJSON}
          disabled={loading || routes.length === 0}
          className="flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold disabled:opacity-50 transition"
          title="Export to JSON"
        >
          <FaDownload /> JSON
        </button>
        <button
          onClick={handlePrint}
          disabled={loading || routes.length === 0}
          className="flex items-center gap-2 px-4 py-2 bg-slate-600 hover:bg-slate-700 text-white rounded-lg font-semibold disabled:opacity-50 transition"
          title="Print Report"
        >
          <FaPrint /> Print
        </button>
      </div>

      {/* FILTERS */}
      <div className="bg-white/60 dark:bg-slate-800/60 backdrop-blur-lg rounded-2xl shadow-md p-6 border border-slate-200 dark:border-slate-700 flex flex-col md:flex-row gap-4">
        <div className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-sm font-semibold text-gray-900 dark:text-white">Vessel Type</label>
            <input
              type="text"
              value={filters.vesselType}
              onChange={(e) => setFilters({ ...filters, vesselType: e.target.value })}
              placeholder="Tanker, Cargo..."
              className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg text-gray-900 dark:text-white bg-white dark:bg-slate-700 placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-700"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-900 dark:text-white">Fuel Type</label>
            <input
              type="text"
              value={filters.fuelType}
              onChange={(e) => setFilters({ ...filters, fuelType: e.target.value })}
              placeholder="HFO, MGO..."
              className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg text-gray-900 dark:text-white bg-white dark:bg-slate-700 placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-700"
            />
          </div>
          <div>
            <label className="text-sm font-semibold text-gray-900 dark:text-white">Year</label>
            <select
              value={filters.year}
              onChange={(e) => setFilters({ ...filters, year: parseInt(e.target.value) })}
              className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg text-gray-900 dark:text-white bg-white dark:bg-slate-700 focus:ring-2 focus:ring-blue-700"
            >
              <option value={2024}>2024</option>
              <option value={2025}>2025</option>
            </select>
          </div>
        </div>

        <div className="flex items-end">
          <button
            onClick={fetchRoutes}
            disabled={loading}
            className="ml-auto bg-gradient-to-r from-blue-700 to-cyan-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg hover:from-blue-800 hover:to-cyan-700 disabled:opacity-40"
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </div>
      </div>

      {/* ERROR */}
      {error && (
        <div className="bg-red-100 border border-red-400 rounded-xl p-4 text-red-800 shadow">
          <strong>Error: </strong> {error}
        </div>
      )}

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white/70 backdrop-blur-lg shadow-xl rounded-2xl p-6 border-t-4 border-blue-700">
          <div className="text-4xl mb-1">📊</div>
          <p className="text-gray-800">Total Routes</p>
          <p className="text-4xl font-bold text-blue-700">{routes.length}</p>
        </div>
        <div className="bg-white/70 backdrop-blur-lg shadow-xl rounded-2xl p-6 border-t-4 border-green-600">
          <div className="text-4xl mb-1">✅</div>
          <p className="text-gray-800">Compliant</p>
          <p className="text-4xl font-bold text-green-700">{compliantCount}</p>
          <p className="text-xs text-green-600">{((compliantCount / routes.length) * 100).toFixed(1)}% compliance</p>
        </div>
        <div className="bg-white/70 backdrop-blur-lg shadow-xl rounded-2xl p-6 border-t-4 border-orange-500">
          <div className="text-4xl mb-1">⚠️</div>
          <p className="text-gray-800">At Risk</p>
          <p className="text-4xl font-bold text-orange-600">{atRiskCount}</p>
          <p className="text-xs text-orange-500">Needs attention</p>
        </div>
        <div className="bg-white/70 backdrop-blur-lg shadow-xl rounded-2xl p-6 border-t-4 border-cyan-600">
          <div className="text-4xl mb-1">📈</div>
          <p className="text-gray-800">Avg Intensity</p>
          <p className="text-4xl font-bold text-cyan-700">{avgIntensity}</p>
          <p className="text-xs text-cyan-600">gCO₂e/MJ</p>
        </div>
      </div>

      {/* ROUTES TABLE */}
      <div className="bg-white/80 dark:bg-slate-800/90 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden border border-blue-200 dark:border-slate-700">
        {routes.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-6xl">🚢</p>
            <p className="text-gray-500 mt-3 text-lg">No routes found. Try adjusting your filters or click Search.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gradient-to-r from-blue-100 to-cyan-100 border-b border-blue-200">
                  <th className="px-6 py-4 text-left">Route ID</th>
                  <th className="px-6 py-4 text-left">Vessel</th>
                  <th className="px-6 py-4 text-left">Fuel</th>
                  <th className="px-6 py-4 text-left">Distance</th>
                  <th className="px-6 py-4 text-left">GHG Intensity</th>
                  <th className="px-6 py-4 text-left">Status</th>
                  <th className="px-6 py-4 text-left">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {routes.map((route) => (
                  <tr key={route.id} className="hover:bg-blue-50/50 transition-colors">
                    <td className="px-6 py-4 font-medium">{route.routeId}</td>
                    <td className="px-6 py-4">{route.vesselType}</td>
                    <td className="px-6 py-4">{route.fuelType}</td>
                    <td className="px-6 py-4">{route.distance.toFixed(0)} nm</td>
                    <td className="px-6 py-4 font-semibold" style={{ color: route.ghgIntensity <= 89.34 ? "#16a34a" : "#f97316" }}>
                      {route.ghgIntensity.toFixed(2)} gCO₂e/MJ
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        route.isBaseline
                          ? "bg-blue-100 text-blue-700"
                          : route.ghgIntensity <= 89.34
                          ? "bg-green-100 text-green-700"
                          : "bg-orange-100 text-orange-700"
                      }`}>
                        {route.isBaseline ? "⭐ Baseline" : route.ghgIntensity <= 89.34 ? "✓ Compliant" : "⚠ At Risk"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {!route.isBaseline && (
                        <button
                          onClick={() => setAsBaseline(route.id)}
                          className="px-3 py-2 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 rounded-lg hover:from-blue-200 hover:to-cyan-200 font-medium transition duration-200"
                        >
                          Set as Baseline
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};

export default RoutesPage;
