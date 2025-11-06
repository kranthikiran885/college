"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { LogOut, MapPin, Phone, AlertCircle, MapPinned, Clock, Users } from "lucide-react"

export default function ParentPortal({ userData, onLogout }) {
  const [selectedChild, setSelectedChild] = useState(0)
  const [showDetails, setShowDetails] = useState([true, false])
  const [alerts, setAlerts] = useState([
    { id: 1, type: "delay", message: "Bus delayed by 5 minutes", time: "2:30 PM" },
    { id: 2, type: "arrival", message: "Bus arrived at pickup stop", time: "2:15 PM" },
    { id: 3, type: "safety", message: "Safe boarding confirmed", time: "2:10 PM" },
  ])

  const children = [
    {
      id: 1,
      name: "Alex Johnson",
      grade: "10A",
      photo: "👨‍🎓",
      currentBus: "BUS-001",
      route: "Route A1",
      status: "on-route",
      eta: "5 mins",
      location: "Sector 15, Delhi",
      latitude: 28.54,
      longitude: 77.39,
      driver: "John Driver",
      driverPhone: "+91-9999999999",
      image: "/security-safety-alert-system.jpg",
    },
    {
      id: 2,
      name: "Emma Johnson",
      grade: "8B",
      photo: "👩‍🎓",
      currentBus: "BUS-002",
      route: "Route A2",
      status: "boarding",
      eta: "12 mins",
      location: "Sector 12, Delhi",
      latitude: 28.52,
      longitude: 77.38,
      driver: "Mike Driver",
      driverPhone: "+91-8888888888",
      image: "/gps-tracking-map-interface.jpg",
    },
  ]

  const toggleChildDetails = (index) => {
    setShowDetails(showDetails.map((show, i) => (i === index ? !show : show)))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 pt-20 pb-20">
      <div className="max-w-6xl mx-auto p-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h1 className="text-3xl font-bold text-white">Parent Portal</h1>
            <p className="text-gray-400">Track your children in real-time</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            onClick={onLogout}
            className="p-3 hover:bg-red-500/20 rounded-lg text-red-400"
          >
            <LogOut className="w-6 h-6" />
          </motion.button>
        </motion.div>

        {/* Children Tabs */}
        <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
          {children.map((child, idx) => (
            <motion.button
              key={child.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedChild(idx)}
              className={`flex-shrink-0 px-6 py-3 rounded-xl font-semibold transition-all border ${
                selectedChild === idx
                  ? "bg-gradient-to-r from-orange-500 to-pink-500 text-white border-orange-400 shadow-lg shadow-orange-500/50"
                  : "bg-slate-800/50 border-purple-500/30 text-gray-300 hover:border-cyan-400/50"
              }`}
            >
              {child.photo} {child.name}
            </motion.button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left - Child Info & Alerts */}
          <div className="lg:col-span-2 space-y-6">
            {children.map(
              (child, idx) =>
                selectedChild === idx && (
                  <motion.div
                    key={child.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    {/* Live Status Card with Image */}
                    <motion.div
                      whileHover={{ y: -4 }}
                      className="relative rounded-2xl overflow-hidden border border-purple-500/30 backdrop-blur-xl"
                    >
                      <img
                        src={child.image || "/placeholder.svg"}
                        alt={child.name}
                        className="w-full h-48 object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-transparent flex items-center justify-between p-6">
                        <div>
                          <p className="text-sm text-gray-400">LIVE TRACKING</p>
                          <h2 className="text-3xl font-bold text-white">{child.name}</h2>
                          <p className="text-sm text-gray-400 mt-1">{child.grade}</p>
                        </div>
                        <motion.div
                          animate={{ scale: [1, 1.1, 1] }}
                          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                          className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center text-3xl shadow-lg"
                        >
                          {child.photo}
                        </motion.div>
                      </div>
                    </motion.div>

                    {/* Status Grid */}
                    <div className="grid grid-cols-2 gap-4">
                      <motion.div
                        whileHover={{ y: -2 }}
                        className="bg-slate-800/50 border border-purple-500/30 rounded-xl p-4"
                      >
                        <p className="text-xs text-gray-400 mb-2">Status</p>
                        <p className="text-lg font-bold text-cyan-400 capitalize flex items-center gap-2">
                          <MapPinned size={18} /> {child.status}
                        </p>
                      </motion.div>
                      <motion.div
                        whileHover={{ y: -2 }}
                        className="bg-slate-800/50 border border-purple-500/30 rounded-xl p-4"
                      >
                        <p className="text-xs text-gray-400 mb-2">ETA</p>
                        <p className="text-lg font-bold text-orange-400 flex items-center gap-2">
                          <Clock size={18} /> {child.eta}
                        </p>
                      </motion.div>
                    </div>

                    {/* Location & Bus Info */}
                    <motion.div
                      whileHover={{ y: -2 }}
                      className="bg-slate-800/50 border border-purple-500/30 rounded-xl p-6"
                    >
                      <h3 className="text-lg font-bold text-white mb-4">Current Location</h3>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 text-gray-300">
                          <MapPin className="w-5 h-5 text-orange-500" />
                          <span>{child.location}</span>
                        </div>
                        <div className="flex items-center gap-3 text-gray-300">
                          <span className="text-xl">🚌</span>
                          <div>
                            <p className="font-semibold text-white">{child.currentBus}</p>
                            <p className="text-sm text-gray-400">{child.route}</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>

                    {/* Driver Info */}
                    <motion.div
                      whileHover={{ y: -2 }}
                      className="bg-slate-800/50 border border-purple-500/30 rounded-xl p-6"
                    >
                      <h3 className="text-lg font-bold text-white mb-4">Driver Information</h3>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-white font-semibold">{child.driver}</p>
                          <p className="text-sm text-gray-400">License: DL-2024-001</p>
                          <div className="flex gap-1 mt-2">
                            {[...Array(5)].map((_, i) => (
                              <span key={i} className="text-yellow-400">
                                ★
                              </span>
                            ))}
                          </div>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          className="p-3 bg-gradient-to-br from-orange-500 to-pink-500 rounded-lg text-white hover:shadow-lg hover:shadow-orange-500/50 transition-all"
                        >
                          <Phone className="w-5 h-5" />
                        </motion.button>
                      </div>
                    </motion.div>

                    {/* Alerts */}
                    <div>
                      <h3 className="text-lg font-bold text-white mb-4">Recent Alerts</h3>
                      <div className="space-y-3">
                        {alerts.map((alert, idx) => (
                          <motion.div
                            key={alert.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 * idx }}
                            className="bg-slate-800/50 border border-purple-500/30 rounded-lg p-4 flex items-start gap-4"
                          >
                            <div
                              className={`w-2 h-2 rounded-full mt-2 ${
                                alert.type === "delay"
                                  ? "bg-orange-500"
                                  : alert.type === "safety"
                                    ? "bg-cyan-400"
                                    : "bg-chart-5"
                              }`}
                            />
                            <div className="flex-1">
                              <p className="text-white font-semibold">{alert.message}</p>
                              <p className="text-xs text-gray-400">{alert.time}</p>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ),
            )}
          </div>

          {/* Right - Map Simulation & Quick Actions */}
          <div className="space-y-6">
            {/* Map Card */}
            <motion.div
              whileHover={{ y: -4 }}
              className="bg-slate-800/50 border border-purple-500/30 rounded-2xl p-6 h-80"
            >
              <h3 className="text-lg font-bold text-white mb-4">Live Map</h3>
              <div className="flex-1 bg-gradient-to-br from-blue-900/30 to-purple-900/30 rounded-lg flex items-center justify-center relative overflow-hidden h-64">
                <svg className="w-full h-full" viewBox="0 0 300 300">
                  <rect width="300" height="300" fill="#1a1a2e" />
                  <polyline
                    points="50,250 100,200 150,150 200,100 250,50"
                    fill="none"
                    stroke="#00d4ff"
                    strokeWidth="2"
                    opacity="0.5"
                  />
                  <motion.circle
                    cx="150"
                    cy="150"
                    r="8"
                    fill="#ff6b35"
                    animate={{ r: [8, 12, 8] }}
                    transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                  />
                  <circle cx="250" cy="50" r="6" fill="#00d4ff" />
                </svg>
              </div>
            </motion.div>

            {/* Quick Actions */}
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-white">Quick Actions</h3>
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="w-full bg-orange-500/20 border border-orange-500/30 hover:border-orange-500/50 text-orange-400 rounded-lg py-3 font-semibold transition-all flex items-center justify-center gap-2"
              >
                <AlertCircle className="w-4 h-4" />
                Emergency Alert
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="w-full bg-cyan-500/20 border border-cyan-500/30 hover:border-cyan-500/50 text-cyan-400 rounded-lg py-3 font-semibold transition-all flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                Contact Driver
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="w-full bg-purple-500/20 border border-purple-500/30 hover:border-purple-500/50 text-purple-400 rounded-lg py-3 font-semibold transition-all flex items-center justify-center gap-2"
              >
                <Users className="w-4 h-4" />
                View History
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
