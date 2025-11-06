"use client"

import { motion } from "framer-motion"
import { Zap, TrendingDown, Clock, BarChart3 } from "lucide-react"
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const ROUTE_DATA = [
  { route: "A1", distance: "12 km", time: "25 min", students: 42, efficiency: 92 },
  { route: "A2", distance: "14 km", time: "28 min", students: 38, efficiency: 88 },
  { route: "B1", distance: "18 km", time: "35 min", students: 45, efficiency: 85 },
  { route: "B2", distance: "16 km", time: "32 min", students: 48, efficiency: 90 },
  { route: "C1", distance: "11 km", time: "22 min", students: 35, efficiency: 95 },
]

const OPTIMIZATION_DATA = [
  { route: "A1", before: 28, after: 25, savings: 3 },
  { route: "A2", before: 32, after: 28, savings: 4 },
  { route: "B1", before: 38, after: 35, savings: 3 },
  { route: "B2", before: 35, after: 32, savings: 3 },
  { route: "C1", before: 25, after: 22, savings: 3 },
]

export default function RouteOptimization() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: "Avg Efficiency", value: "90%", icon: Zap, color: "from-orange-500 to-pink-500" },
          { label: "Time Saved", value: "16 hrs/week", icon: Clock, color: "from-cyan-500 to-blue-500" },
          { label: "CO2 Reduced", value: "240 kg/week", icon: TrendingDown, color: "from-green-500 to-emerald-500" },
          { label: "Routes Optimized", value: "5/5", icon: BarChart3, color: "from-purple-500 to-pink-500" },
        ].map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="relative rounded-xl p-6 backdrop-blur-xl border border-purple-500/30 overflow-hidden group"
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-10 group-hover:opacity-20 transition-opacity`}
            />
            <div className="relative z-10 flex items-start justify-between">
              <div>
                <p className="text-gray-400 text-sm">{stat.label}</p>
                <p className="text-2xl font-bold text-white mt-2">{stat.value}</p>
              </div>
              <div className={`p-3 rounded-lg bg-gradient-to-br ${stat.color}`}>
                <stat.icon className="w-5 h-5 text-white" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-purple-500/30 rounded-xl p-6 backdrop-blur-xl"
        >
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <div className="w-3 h-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full" />
            Time Optimization
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={OPTIMIZATION_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(139, 92, 246, 0.1)" />
              <XAxis dataKey="route" stroke="#9a9aaa" />
              <YAxis stroke="#9a9aaa" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1a1a2e",
                  border: "1px solid #8b5cf6",
                  borderRadius: "8px",
                  boxShadow: "0 0 20px rgba(139, 92, 246, 0.3)",
                }}
                labelStyle={{ color: "#fff" }}
              />
              <Bar dataKey="before" fill="#ff6b35" radius={[8, 8, 0, 0]} name="Before" />
              <Bar dataKey="after" fill="#00d4ff" radius={[8, 8, 0, 0]} name="After" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-purple-500/30 rounded-xl p-6 backdrop-blur-xl"
        >
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <div className="w-3 h-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full" />
            Route Efficiency
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={ROUTE_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(139, 92, 246, 0.1)" />
              <XAxis dataKey="route" stroke="#9a9aaa" />
              <YAxis stroke="#9a9aaa" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1a1a2e",
                  border: "1px solid #8b5cf6",
                  borderRadius: "8px",
                  boxShadow: "0 0 20px rgba(139, 92, 246, 0.3)",
                }}
                labelStyle={{ color: "#fff" }}
              />
              <Line
                type="monotone"
                dataKey="efficiency"
                stroke="#00d4ff"
                strokeWidth={3}
                dot={{ fill: "#00d4ff", r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-purple-500/30 rounded-xl p-6 backdrop-blur-xl overflow-x-auto"
      >
        <h3 className="text-lg font-bold text-white mb-4">Routes Overview</h3>
        <table className="w-full">
          <thead>
            <tr className="border-b border-purple-500/30">
              <th className="text-left py-3 px-4 font-semibold text-gray-400">Route</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-400">Distance</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-400">Est. Time</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-400">Students</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-400">Efficiency</th>
            </tr>
          </thead>
          <tbody>
            {ROUTE_DATA.map((route, idx) => (
              <motion.tr
                key={route.route}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + idx * 0.05 }}
                className="border-b border-purple-500/20 hover:bg-slate-700/30 transition-colors"
              >
                <td className="py-3 px-4 font-bold text-white">{route.route}</td>
                <td className="py-3 px-4 text-gray-300">{route.distance}</td>
                <td className="py-3 px-4 text-gray-300">{route.time}</td>
                <td className="py-3 px-4 text-gray-300">{route.students}</td>
                <td className="py-3 px-4">
                  <span className="px-3 py-1 bg-gradient-to-r from-cyan-500 to-blue-500 text-white text-xs font-bold rounded-full">
                    {route.efficiency}%
                  </span>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  )
}
