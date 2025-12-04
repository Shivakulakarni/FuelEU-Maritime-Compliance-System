import React, { useState, useEffect } from "react";
import apiService from "../../infrastructure/apiClient";
import { Pool } from "../../../core/domain/entities";

export const PoolingPage: React.FC = () => {
  const [year, setYear] = useState(2024);
  const [pools, setPools] = useState<Pool[]>([]);
  const [shipIds, setShipIds] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    fetchPools();
  }, []);

  const fetchPools = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await apiService.getPools(year);
      if (Array.isArray(data)) {
        setPools(data);
      } else {
        setPools([]);
      }
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to fetch pools");
      setPools([]);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePool = async () => {
    setError("");
    setSuccess("");

    if (!shipIds || shipIds.trim() === "") {
      setError("Please enter at least one ship ID");
      return;
    }

    const ids = shipIds
      .split(",")
      .map((id) => id.trim())
      .filter((id) => id.length > 0);

    if (ids.length < 2) {
      setError("Please enter at least 2 ship IDs separated by commas");
      return;
    }

    const invalidIds = ids.filter((id) => !/^[A-Z0-9]{3,}$/.test(id));
    if (invalidIds.length > 0) {
      setError(`Invalid ship ID format: ${invalidIds.join(", ")}. Use uppercase alphanumeric.`);
      return;
    }

    const uniqueIds = new Set(ids);
    if (uniqueIds.size !== ids.length) {
      setError("Duplicate ship IDs detected. Please enter unique ship IDs.");
      return;
    }

    try {
      setLoading(true);
      await apiService.createPool(year, ids);
      setSuccess(`Pool created successfully with ${ids.length} ships`);
      setShipIds("");
      await fetchPools();
    } catch (err: any) {
      setError(err.response?.data?.error || "Failed to create pool");
    } finally {
      setLoading(false);
    }
  };

  const totalPoolCB = pools.reduce((sum, pool) => sum + (pool.totalCb || 0), 0);
  const avgPoolCB = pools.length > 0 ? totalPoolCB / pools.length : 0;
  const totalMembers = pools.reduce((sum, pool) => sum + (pool.members?.length || 0), 0);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 via-blue-700 to-cyan-600 text-white rounded-3xl p-8 shadow-xl">
        <h1 className="text-5xl font-extrabold">🤝 Pool Management</h1>
        <p className="mt-3 text-lg opacity-90">
          Manage ship alliances and compliance pool creation in a single place.
        </p>
      </div>

      {/* Create Pool */}
      <div className="backdrop-blur-sm bg-white/85 dark:bg-slate-800/90 border border-blue-200 dark:border-slate-700 shadow-xl rounded-3xl p-8">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
          <span className="text-3xl">➕</span> Create New Pool
        </h2>
        <p className="text-gray-700 dark:text-gray-300 text-sm mb-6">
          Combine ships to pool their compliance balances.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-sm font-medium text-gray-900 dark:text-white">Year</label>
            <select
              value={year}
              onChange={(e) => setYear(parseInt(e.target.value))}
              className="mt-2 w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white shadow-sm focus:ring-2 focus:ring-blue-700"
            >
              <option value={2024}>2024</option>
              <option value={2025}>2025</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-900 dark:text-white">Ship IDs (comma-separated)</label>
            <input
              type="text"
              value={shipIds}
              onChange={(e) => setShipIds(e.target.value)}
              placeholder="SHIP001, SHIP002..."
              className="mt-2 w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 shadow-sm focus:ring-2 focus:ring-blue-700"
            />
          </div>
        </div>

        <div className="flex gap-4 mt-6">
          <button
            onClick={handleCreatePool}
            disabled={loading}
            className="flex-1 bg-gradient-to-r from-blue-700 to-cyan-600 text-white py-3 rounded-xl font-bold hover:from-blue-800 hover:to-cyan-700 transition"
          >
            {loading ? "Creating..." : "Create Pool"}
          </button>

          <button
            onClick={fetchPools}
            disabled={loading}
            className="flex-1 bg-gradient-to-r from-slate-200 to-slate-300 text-slate-700 py-3 rounded-xl font-semibold hover:from-slate-300 hover:to-slate-400 transition-all hover:scale-105 flex items-center justify-center gap-2"
          >
            <span className="text-lg">🔃</span> Refresh Pools
          </button>
        </div>
      </div>

      {/* Alerts */}
      {error && (
        <div className="bg-red-100 border-l-4 border-red-600 p-4 rounded-xl shadow-md">
          <strong className="text-red-800">❌ Error:</strong>
          <p className="text-red-700 text-sm mt-1">{error}</p>
        </div>
      )}

      {success && (
        <div className="bg-cyan-50 text-cyan-700 border border-cyan-300 p-4 rounded-xl shadow-md">
          <strong className="text-cyan-800">✅ Success:</strong>
          <p className="text-cyan-700 text-sm mt-1">{success}</p>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard icon="🤝" label="Total Pools" value={pools.length} color="blue" />
        <StatCard icon="🚢" label="Total Members" value={totalMembers} color="cyan" />
        <StatCard icon="📊" label="Total Pool CB" value={totalPoolCB.toFixed(2)} color="green" />
        <StatCard icon="📈" label="Avg Pool CB" value={avgPoolCB.toFixed(2)} color="purple" />
      </div>

      {/* Pool List */}
      <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-xl border border-blue-200 overflow-hidden">
        {pools.length === 0 ? (
          <div className="p-12 text-center">
            <div className="text-7xl mb-4">🤝</div>
            <p className="text-gray-600 text-lg">No pools created yet.</p>
          </div>
        ) : (
          <div className="space-y-6 p-6">
            {pools.map((pool) => {
              const members = pool.members || [];
              const surplusMembers = members.filter((m) => m.cbAfter > 0).length;
              const deficitMembers = members.filter((m) => m.cbAfter < 0).length;

              return (
                <div
                  key={pool.id}
                  className="p-6 border border-blue-200 rounded-2xl bg-white/80 backdrop-blur-sm hover:shadow-xl hover:border-blue-300 transition-all"
                >
                  {/* Header */}
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">
                        Pool {pool.id.substring(0, 8)}
                      </h3>
                      <p className="text-sm text-gray-600">Year {pool.year}</p>
                    </div>

                    <div className="text-right">
                      <span className="text-sm text-gray-500">Total CB</span>
                      <p
                        className={`text-3xl font-extrabold ${
                          pool.totalCb >= 0 ? "text-green-600" : "text-orange-600"
                        }`}
                      >
                        {pool.totalCb.toFixed(2)}
                      </p>
                    </div>
                  </div>

                  {/* Stats Row */}
                  <div className="grid grid-cols-3 gap-6 py-4 border-b border-slate-200">
                    <MiniStat label="Members" value={members.length} color="blue" />
                    <MiniStat label="Surplus" value={surplusMembers} color="green" />
                    <MiniStat label="Deficit" value={deficitMembers} color="orange" />
                  </div>

                  {/* Members Table */}
                  <div className="overflow-x-auto mt-4">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-gray-50 border-b border-gray-200">
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700">
                            Ship ID
                          </th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700">
                            Before
                          </th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700">
                            After
                          </th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700">
                            Change
                          </th>
                          <th className="px-3 py-2 text-left text-xs font-semibold text-gray-700">
                            Status
                          </th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-gray-200">
                        {members.map((member) => {
                          const change = member.cbAfter - member.cbBefore;
                          const sign = change > 0 ? "+" : "";

                          return (
                            <tr key={member.id} className="hover:bg-gray-50">
                              <td className="px-3 py-2 font-semibold text-gray-900">
                                {member.shipId}
                              </td>

                              <td className="px-3 py-2">
                                <span
                                  className={
                                    member.cbBefore >= 0 ? "text-green-600" : "text-orange-600"
                                  }
                                >
                                  {member.cbBefore.toFixed(2)}
                                </span>
                              </td>

                              <td className="px-3 py-2">
                                <span
                                  className={
                                    member.cbAfter >= 0 ? "text-green-600" : "text-orange-600"
                                  }
                                >
                                  {member.cbAfter.toFixed(2)}
                                </span>
                              </td>

                              <td className="px-3 py-2 font-bold">
                                <span
                                  className={
                                    change > 0
                                      ? "text-green-600"
                                      : change < 0
                                      ? "text-orange-600"
                                      : "text-gray-600"
                                  }
                                >
                                  {sign}
                                  {change.toFixed(2)}
                                </span>
                              </td>

                              <td className="px-3 py-2">
                                <span
                                  className={`px-3 py-1 rounded-lg text-xs font-bold ${
                                    member.cbAfter > 0
                                      ? "bg-green-100 text-green-800"
                                      : "bg-orange-100 text-orange-800"
                                  }`}
                                >
                                  {member.cbAfter > 0 ? "✓ Surplus" : "⚠ Deficit"}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

/* Components */
const StatCard = ({
  icon,
  label,
  value,
  color,
}: {
  icon: string;
  label: string;
  value: any;
  color: string;
}) => {
  const colorMap: any = {
    blue: "border-blue-500",
    cyan: "border-cyan-500",
    green: "border-green-500",
    purple: "border-purple-500",
    orange: "border-orange-500",
  };

  return (
    <div
      className={`bg-white/80 backdrop-blur-sm rounded-2xl p-6 border-l-4 shadow-lg ${colorMap[color]}`}
    >
      <div className="text-5xl mb-2">{icon}</div>
      <p className="text-sm text-gray-600">{label}</p>
      <p className="text-4xl font-bold mt-2">{value}</p>
    </div>
  );
};

const MiniStat = ({
  label,
  value,
  color,
}: {
  label: string;
  value: any;
  color: string;
}) => {
  const colorMap: any = {
    blue: "text-blue-600",
    green: "text-green-600",
    orange: "text-orange-600",
  };

  return (
    <div className="text-center">
      <p className="text-xs text-gray-600">{label}</p>
      <p className={`text-3xl font-bold ${colorMap[color]}`}>{value}</p>
    </div>
  );
};

export default PoolingPage;
