import React, { useState, useEffect } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import apiService from "../../infrastructure/apiClient";
import {
  RouteComparison,
  TARGET_INTENSITY_2025,
} from "../../../core/domain/entities";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export const ComparePage: React.FC = () => {
  const [comparisons, setComparisons] = useState<RouteComparison[]>([]);
  const [year, setYear] = useState(2024);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchComparison();
  }, []);

  const fetchComparison = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await apiService.getComparison(year);
      setComparisons(Array.isArray(data) ? data : []);
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to fetch comparisons");
      setComparisons([]);
    } finally {
      setLoading(false);
    }
  };

  const chartData = {
    labels: comparisons?.map((c) => c.comparison?.routeId) || [],
    datasets: [
      {
        label: "Baseline Intensity",
        data: comparisons?.map((c) => c.baseline?.ghgIntensity ?? 0) || [],
        backgroundColor: "rgba(0, 119, 182, 0.5)", // ocean-blue
        borderColor: "rgb(0, 119, 182)",
        borderWidth: 2,
      },
      {
        label: "Actual Intensity",
        data: comparisons?.map((c) => c.comparison?.ghgIntensity ?? 0) || [],
        backgroundColor: "rgba(46, 196, 182, 0.5)", // cyan-green
        borderColor: "rgb(46, 196, 182)",
        borderWidth: 2,
      },
      {
        label: "Target (89.34)",
        data: comparisons?.map(() => TARGET_INTENSITY_2025) || [],
        backgroundColor: "rgba(255, 159, 64, 0.5)",
        borderColor: "rgb(255, 159, 64)",
        borderWidth: 2,
      },
    ],
  };

  const compliantCount =
    comparisons?.filter((c) => c.analysis?.compliant).length || 0;

  const complianceRate =
    comparisons.length > 0
      ? ((compliantCount / comparisons.length) * 100).toFixed(1)
      : "0";

  const avgGap =
    comparisons.length > 0
      ? (
          comparisons.reduce(
            (sum, c) => sum + (c.analysis?.complianceGap ?? 0),
            0
          ) / comparisons.length
        ).toFixed(2)
      : "0";

  return (
    <div className="space-y-5">

      {/* HERO / TITLE */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-700 to-cyan-600 rounded-2xl shadow-xl p-8 text-white border border-blue-800">
        <h2 className="text-4xl font-extrabold tracking-wide flex items-center gap-3">
          🌊 Route Emission Comparison
        </h2>
        <p className="text-lg opacity-90 mt-2">
          Real-time analysis of route intensities vs baseline & compliance targets.
        </p>
      </div>

      {/* YEAR SELECT */}
      <div className="bg-white/80 dark:bg-slate-800/90 backdrop-blur-sm rounded-2xl shadow-md p-6 border border-blue-200 dark:border-slate-700 flex items-center gap-4">
        <label className="text-sm font-semibold text-gray-900 dark:text-white">Select Year:</label>

        <select
          value={year}
          onChange={(e) => setYear(parseInt(e.target.value))}
          className="px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg text-gray-900 dark:text-white bg-white dark:bg-slate-700 focus:ring-2 focus:ring-blue-700"
        >
          <option value={2024}>2024</option>
          <option value={2025}>2025</option>
        </select>

        <button
          onClick={fetchComparison}
          disabled={loading}
          className="ml-auto bg-gradient-to-r from-blue-700 to-cyan-600 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg hover:from-blue-800 hover:to-cyan-700 disabled:opacity-40 flex items-center gap-2 transition-transform hover:scale-105"
        >
          {loading ? (
            <>
              <span className="animate-spin text-xl">⚡</span> Loading...
            </>
          ) : (
            <>
              <span className="text-lg">🔃</span> Refresh Data
            </>
          )}
        </button>
      </div>

      {/* ERROR */}
      {error && (
        <div className="bg-red-100 border border-red-400 rounded-xl p-4 text-red-800 shadow">
          <strong>Error: </strong> {error}
        </div>
      )}

      {/* STATS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg shadow-xl rounded-2xl p-6 border-t-4 border-blue-700">
          <div className="text-4xl mb-1">📦</div>
          <p className="text-gray-800 dark:text-gray-200">Total Comparisons</p>
          <p className="text-4xl font-bold text-blue-700 dark:text-blue-400">{comparisons.length}</p>
        </div>

        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg shadow-xl rounded-2xl p-6 border-t-4 border-green-600">
          <div className="text-4xl mb-1">✔</div>
          <p className="text-gray-800 dark:text-gray-200">Compliant Routes</p>
          <p className="text-4xl font-bold text-green-700 dark:text-green-400">{compliantCount}</p>
          <p className="text-xs text-green-600 dark:text-green-400">{complianceRate}% compliance</p>
        </div>

        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg shadow-xl rounded-2xl p-6 border-t-4 border-orange-500">
          <div className="text-4xl mb-1">📉</div>
          <p className="text-gray-800 dark:text-gray-200">Average Gap</p>
          <p className="text-4xl font-bold text-orange-600 dark:text-orange-400">{avgGap}</p>
        </div>

        <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-lg shadow-xl rounded-2xl p-6 border-t-4 border-cyan-600">
          <div className="text-4xl mb-1">🎯</div>
          <p className="text-gray-800 dark:text-gray-200">Target Intensity</p>
          <p className="text-4xl font-bold text-cyan-700 dark:text-cyan-400">89.34</p>
        </div>

      </div>

      {/* CHART */}
      {comparisons.length > 0 && (
        <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-2xl shadow-xl p-6 border border-blue-200 dark:border-slate-700">
          <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
            Intensity Comparison Chart
          </h3>
          <div className="h-96">
            <Bar
              data={chartData}
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                  legend: { position: "top" },
                  title: {
                    display: true,
                    text: "Route GHG Intensities",
                  },
                },
              }}
            />
          </div>
        </div>
      )}

      {/* TABLE */}
      <div className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden border border-blue-200 dark:border-slate-700">
        {comparisons.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-6xl">📊</p>
            <p className="text-gray-500 dark:text-gray-400 mt-3 text-lg">
              No comparison data available.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-blue-50 dark:bg-slate-700 border-b border-blue-100 dark:border-slate-600">
                  <th className="px-6 py-4 text-left text-gray-900 dark:text-white">Route ID</th>
                  <th className="px-6 py-4 text-left text-gray-900 dark:text-white">Baseline</th>
                  <th className="px-6 py-4 text-left text-gray-900 dark:text-white">Actual</th>
                  <th className="px-6 py-4 text-left text-gray-900 dark:text-white">% Diff</th>
                  <th className="px-6 py-4 text-left text-gray-900 dark:text-white">Gap</th>
                  <th className="px-6 py-4 text-left text-gray-900 dark:text-white">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200 dark:divide-slate-700">
                {comparisons.map((comp, index) => (
                  <tr key={index} className="hover:bg-gray-50 dark:hover:bg-slate-700/50">
                    <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                      {comp.comparison?.routeId ?? "-"}
                    </td>

                    <td className="px-6 py-4 text-gray-900 dark:text-gray-200">{comp.baseline?.ghgIntensity?.toFixed(2)}</td>

                    <td className="px-6 py-4 text-gray-900 dark:text-gray-200">{comp.comparison?.ghgIntensity?.toFixed(2)}</td>

                    <td className="px-6 py-4">
                      <span
                        className={
                          comp.analysis?.percentDiff > 0
                            ? "text-orange-600 dark:text-orange-400 font-semibold"
                            : "text-green-600 dark:text-green-400 font-semibold"
                        }
                      >
                        {comp.analysis?.percentDiff?.toFixed(2)}%
                      </span>
                    </td>

                    <td className="px-6 py-4 font-semibold text-gray-900 dark:text-gray-200">
                      {comp.analysis?.complianceGap?.toFixed(2)}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-bold ${
                          comp.analysis?.compliant
                            ? "bg-green-100 text-green-700"
                            : "bg-orange-100 text-orange-700"
                        }`}
                      >
                        {comp.analysis?.compliant ? "Compliant ✓" : "Non-Compliant ⚠"}
                      </span>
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

export default ComparePage;
