"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { AlertTriangle, PhoneCall, Zap, Clock } from "lucide-react"

const ALERTS = [
  {
    id: 1,
    type: "SOS",
    driver: "Driver-001",
    route: "Route A1",
    location: "Sector 12",
    time: "2 mins ago",
    status: "active",
    severity: "critical",
  },
  {
    id: 2,
    type: "Speed Alert",
    driver: "Driver-002",
    route: "Route B2",
    location: "Highway 5",
    time: "5 mins ago",
    status: "acknowledged",
    severity: "warning",
  },
  {
    id: 3,
    type: "Route Deviation",
    driver: "Driver-003",
    route: "Route C3",
    location: "Sector 8",
    time: "10 mins ago",
    status: "resolved",
    severity: "info",
  },
  {
    id: 4,
    type: "Student Missing",
    driver: "Driver-001",
    route: "Route A2",
    location: "Stop 4",
    time: "15 mins ago",
    status: "acknowledged",
    severity: "critical",
  },
]

const INCIDENT_REPORTS = [
  { id: 1, title: "Minor Accident", bus: "BUS-002", date: "Today", status: "under-review", severity: "medium" },
  { id: 2, title: "Equipment Malfunction", bus: "BUS-005", date: "Yesterday", status: "resolved", severity: "low" },
  { id: 3, title: "Driver Behavior", bus: "BUS-001", date: "2 days ago", status: "resolved", severity: "low" },
]

export default function SafetyAlerts() {
  const [selectedAlert, setSelectedAlert] = useState(null)

  return (
    <div className="space-y-6">
      {/* Active Alerts */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-red-500/30 rounded-xl p-6 backdrop-blur-xl"
      >
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className="w-5 h-5 text-red-500" />
          <h3 className="text-lg font-bold text-white">Active Alerts</h3>
          <span className="ml-auto px-3 py-1 bg-red-500/20 text-red-400 text-xs font-bold rounded-full">
            {ALERTS.filter((a) => a.status === "active").length} Active
          </span>
        </div>

        <div className="space-y-3">
          {ALERTS.map((alert, idx) => (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ x: 4 }}
              onClick={() => setSelectedAlert(alert)}
              className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                alert.status === "active"
                  ? "border-red-500/50 bg-red-500/10"
                  : alert.status === "acknowledged"
                    ? "border-orange-500/50 bg-orange-500/10"
                    : "border-cyan-500/50 bg-cyan-500/10"
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-3">
                  {alert.severity === "critical" && (
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY }}
                      className="w-3 h-3 bg-red-500 rounded-full shadow-lg shadow-red-500/50"
                    />
                  )}
                  {alert.severity !== "critical" && <div className="w-3 h-3 bg-orange-500 rounded-full" />}
                  <div>
                    <p className="font-bold text-white">{alert.type}</p>
                    <p className="text-xs text-gray-400">
                      {alert.driver} • {alert.route}
                    </p>
                  </div>
                </div>
                <span className="text-xs text-gray-400">{alert.time}</span>
              </div>

              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-400">📍 {alert.location}</p>
                {alert.status === "active" && (
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-pink-500 text-white px-3 py-1 rounded-lg text-xs font-semibold hover:shadow-lg hover:shadow-orange-500/50"
                  >
                    <PhoneCall className="w-3 h-3" />
                    Call
                  </motion.button>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Incident Reports */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-purple-500/30 rounded-xl p-6 backdrop-blur-xl"
      >
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <Zap className="w-5 h-5 text-orange-500" />
          Incident Reports
        </h3>
        <div className="space-y-3">
          {INCIDENT_REPORTS.map((incident, idx) => (
            <motion.div
              key={incident.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 + idx * 0.1 }}
              className="p-4 bg-slate-700/30 border border-purple-500/20 rounded-lg flex items-center justify-between hover:border-cyan-400/50 transition-all"
            >
              <div>
                <p className="font-bold text-white">{incident.title}</p>
                <p className="text-sm text-gray-400">
                  {incident.bus} • {incident.date}
                </p>
              </div>
              <span
                className={`text-xs font-bold px-3 py-1 rounded-full ${
                  incident.status === "resolved" ? "bg-cyan-500/20 text-cyan-400" : "bg-orange-500/20 text-orange-400"
                }`}
              >
                {incident.status}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Document Expiry */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-purple-500/30 rounded-xl p-6 backdrop-blur-xl"
      >
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5 text-cyan-400" />
          Document Expiry Alerts
        </h3>
        <div className="space-y-3">
          {[
            { doc: "License - Driver-001", expires: "5 days", status: "warning" },
            { doc: "Insurance - BUS-002", expires: "15 days", status: "warning" },
            { doc: "Pollution - BUS-005", expires: "Expired", status: "critical" },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + idx * 0.05 }}
              className="flex items-center justify-between p-3 bg-slate-700/30 border border-purple-500/20 rounded-lg"
            >
              <p className="text-white font-medium">{item.doc}</p>
              <span
                className={`text-xs font-bold px-3 py-1 rounded-full ${
                  item.status === "critical" ? "bg-red-500/20 text-red-400" : "bg-orange-500/20 text-orange-400"
                }`}
              >
                {item.expires}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
