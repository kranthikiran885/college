"use client"

import { motion } from "framer-motion"
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"

const TRIP_DATA = [
  { day: "Mon", trips: 24, students: 1250, delay: 5 },
  { day: "Tue", trips: 22, students: 1200, delay: 3 },
  { day: "Wed", trips: 28, students: 1350, delay: 8 },
  { day: "Thu", trips: 25, students: 1280, delay: 4 },
  { day: "Fri", trips: 30, students: 1400, delay: 2 },
  { day: "Sat", trips: 12, students: 600, delay: 1 },
]

export default function AnalyticsSection() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Trip Analytics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-purple-500/30 rounded-xl p-6 backdrop-blur-xl"
      >
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <div className="w-3 h-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full" />
          Weekly Trip Analytics
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={TRIP_DATA}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(139, 92, 246, 0.1)" />
            <XAxis dataKey="day" stroke="#9a9aaa" />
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
            <Bar dataKey="trips" fill="url(#barGradient)" radius={[8, 8, 0, 0]} />
            <defs>
              <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ff6b35" />
                <stop offset="100%" stopColor="#ff1493" />
              </linearGradient>
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Student Growth */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.4 }}
        className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-purple-500/30 rounded-xl p-6 backdrop-blur-xl"
      >
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <div className="w-3 h-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full" />
          Student Growth Trend
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={TRIP_DATA}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(139, 92, 246, 0.1)" />
            <XAxis dataKey="day" stroke="#9a9aaa" />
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
              dataKey="students"
              stroke="#00d4ff"
              strokeWidth={3}
              dot={{ fill: "#00d4ff", r: 5 }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  )
}
