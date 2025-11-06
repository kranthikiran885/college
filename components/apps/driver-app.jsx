"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { LogOut, AlertCircle, CheckCircle, Phone, Navigation, Gauge, Fuel, Users, MapPin } from "lucide-react"

export default function DriverApp({ userData, onLogout }) {
  const [tripStarted, setTripStarted] = useState(false)
  const [showSpeedometer, setShowSpeedometer] = useState(false)
  const [students, setStudents] = useState([
    { id: 1, name: "John Doe", stop: "Stop-A", status: "pending", seatNum: "A-01" },
    { id: 2, name: "Sarah Smith", stop: "Stop-A", status: "boarded", seatNum: "A-02" },
    { id: 3, name: "Mike Johnson", stop: "Stop-B", status: "pending", seatNum: "B-01" },
  ])

  const handleStudentBoarded = (id) => {
    setStudents(students.map((s) => (s.id === id ? { ...s, status: "boarded" } : s)))
  }

  const currentSpeed = 45
  const maxSpeed = 80
  const boardedCount = students.filter((s) => s.status === "boarded").length

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 pt-20 pb-20">
      <div className="max-w-2xl mx-auto p-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h1 className="text-2xl font-bold text-white">Hi, {userData.name}!</h1>
            <p className="text-gray-400">Route B2 - 8 stops</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            onClick={onLogout}
            className="p-2 hover:bg-red-500/20 rounded-lg text-red-400"
          >
            <LogOut className="w-5 h-5" />
          </motion.button>
        </motion.div>

        {/* Trip Status with Image */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative rounded-2xl overflow-hidden mb-6 border border-purple-500/30 backdrop-blur-xl"
        >
          <img src="/gps-tracking-map-interface.jpg" alt="Current Route" className="w-full h-40 object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-transparent flex items-center justify-between p-6">
            <div>
              <p className="text-sm text-gray-400">Trip Status</p>
              <p className="text-2xl font-bold text-white">{tripStarted ? "In Progress" : "Ready to Start"}</p>
              <div className="mt-2 flex gap-4 text-sm">
                <div className="flex items-center gap-1 text-cyan-400">
                  <MapPin size={14} /> 5.2 km completed
                </div>
                <div className="flex items-center gap-1 text-orange-400">
                  <Users size={14} /> {boardedCount}/{students.length} students
                </div>
              </div>
            </div>
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
              className={`p-4 rounded-xl ${tripStarted ? "bg-gradient-to-br from-cyan-500 to-blue-500" : "bg-gradient-to-br from-orange-500 to-pink-500"}`}
            >
              <Navigation className="w-8 h-8 text-white" />
            </motion.div>
          </div>

          {/* Progress Bar */}
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-900/50">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: tripStarted ? "42%" : "0%" }}
              transition={{ duration: 2 }}
              className="bg-gradient-to-r from-orange-500 to-cyan-400 h-full"
            />
          </div>
        </motion.div>

        {/* Distance and Fuel Status */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <motion.div whileHover={{ y: -2 }} className="bg-slate-800/50 border border-purple-500/30 rounded-xl p-4">
            <p className="text-xs text-gray-400 mb-1">Distance</p>
            <p className="text-2xl font-bold text-cyan-400">12.5 km</p>
          </motion.div>
          <motion.div whileHover={{ y: -2 }} className="bg-slate-800/50 border border-purple-500/30 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-400 mb-1">Fuel</p>
                <p className="text-2xl font-bold text-orange-400">75%</p>
              </div>
              <Fuel className="w-6 h-6 text-orange-500" />
            </div>
          </motion.div>
        </div>

        {/* Trip Controls */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowSpeedometer(!showSpeedometer)}
            className="flex items-center justify-center gap-2 bg-slate-800/50 border border-purple-500/30 hover:border-cyan-400/50 py-3 rounded-lg text-cyan-400 font-semibold transition-all"
          >
            <Gauge className="w-5 h-5" />
            Speed Monitor
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center justify-center gap-2 bg-slate-800/50 border border-purple-500/30 hover:border-cyan-400/50 py-3 rounded-lg text-cyan-400 font-semibold transition-all"
          >
            <Navigation className="w-5 h-5" />
            Navigate
          </motion.button>
        </div>

        {/* Speedometer */}
        {showSpeedometer && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-slate-800/50 border border-purple-500/30 rounded-2xl p-6 mb-6"
          >
            <h3 className="text-lg font-bold text-white mb-4 text-center">Speed Monitor</h3>
            <div className="flex items-center justify-center mb-4">
              <div className="relative w-40 h-40">
                <svg viewBox="0 0 200 200" className="w-full h-full">
                  <circle cx="100" cy="100" r="95" fill="none" stroke="#2a2a3e" strokeWidth="2" />
                  <circle cx="100" cy="100" r="90" fill="none" stroke="#1a1a2e" strokeWidth="1" />
                  {[...Array(9)].map((_, i) => {
                    const angle = (i * 20 - 90) * (Math.PI / 180)
                    const x1 = 100 + 85 * Math.cos(angle)
                    const y1 = 100 + 85 * Math.sin(angle)
                    const x2 = 100 + 95 * Math.cos(angle)
                    const y2 = 100 + 95 * Math.sin(angle)
                    return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#9a9aaa" strokeWidth="2" />
                  })}
                  <motion.line
                    x1="100"
                    y1="100"
                    x2={100 + 70 * Math.cos((((currentSpeed / maxSpeed) * 160 - 90) * Math.PI) / 180)}
                    y2={100 + 70 * Math.sin((((currentSpeed / maxSpeed) * 160 - 90) * Math.PI) / 180)}
                    stroke="#ff6b35"
                    strokeWidth="3"
                    strokeLinecap="round"
                    animate={{ rotate: (currentSpeed / maxSpeed) * 160 - 90 }}
                  />
                  <circle cx="100" cy="100" r="6" fill="#ff6b35" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-center">
                  <div>
                    <p className="text-2xl font-bold text-white">{currentSpeed}</p>
                    <p className="text-xs text-gray-400">km/h</p>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-xs text-center text-gray-400">Speed Limit: {maxSpeed} km/h</p>
          </motion.div>
        )}

        {/* Trip Control Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setTripStarted(!tripStarted)}
          className={`w-full py-3 rounded-lg font-bold text-white transition-all mb-6 ${
            tripStarted
              ? "bg-gradient-to-r from-red-600 to-red-500 hover:shadow-lg hover:shadow-red-500/50"
              : "bg-gradient-to-r from-orange-500 to-pink-500 hover:shadow-lg hover:shadow-orange-500/50"
          }`}
        >
          {tripStarted ? "End Trip" : "Start Trip"}
        </motion.button>

        {/* Students Manifest */}
        <h2 className="text-lg font-bold text-white mb-4">
          Student Manifest ({boardedCount}/{students.length})
        </h2>
        <div className="space-y-3 mb-6">
          {students.map((student, idx) => (
            <motion.div
              key={student.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * (idx + 2) }}
              className="bg-slate-800/50 border border-purple-500/30 rounded-lg p-4 hover:border-cyan-400/50 transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="font-bold text-white">{student.name}</p>
                  <p className="text-xs text-gray-400">
                    {student.stop} • Seat {student.seatNum}
                  </p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  onClick={() => handleStudentBoarded(student.id)}
                  className={`p-2 rounded-lg transition-all ${
                    student.status === "boarded"
                      ? "bg-cyan-500/20 text-cyan-400"
                      : "bg-slate-700/50 hover:bg-orange-500/20 text-orange-400 border border-purple-500/30"
                  }`}
                >
                  <CheckCircle className="w-5 h-5" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-slate-800/50 border border-purple-500/30 rounded-xl p-4 flex flex-col items-center gap-2 hover:border-cyan-400/50 transition-all"
          >
            <Phone className="w-6 h-6 text-cyan-400" />
            <span className="text-xs text-gray-300">Call Admin</span>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-slate-800/50 border border-purple-500/30 rounded-xl p-4 flex flex-col items-center gap-2 hover:border-orange-500/50 transition-all"
          >
            <Navigation className="w-6 h-6 text-orange-500" />
            <span className="text-xs text-gray-300">Navigate</span>
          </motion.button>
        </div>

        {/* Emergency SOS */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full bg-gradient-to-r from-red-600 to-red-500 text-white py-4 rounded-lg font-bold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-red-500/50 transition-all"
        >
          <AlertCircle className="w-5 h-5" />
          Emergency SOS
        </motion.button>
      </div>
    </div>
  )
}
