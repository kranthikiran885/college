"use client"
import { motion } from "framer-motion"
import { Edit2, Trash2, Fuel, AlertTriangle, CheckCircle, Zap } from "lucide-react"

const VEHICLES = [
  {
    id: 1,
    plate: "DL-01-AB-2024",
    route: "Route A1",
    capacity: 45,
    occupancy: 42,
    fuel: 75,
    status: "active",
    maintenance: "Good",
  },
  {
    id: 2,
    plate: "DL-02-AB-2024",
    route: "Route B2",
    capacity: 50,
    occupancy: 38,
    fuel: 45,
    status: "active",
    maintenance: "Alert",
  },
  {
    id: 3,
    plate: "DL-03-AB-2024",
    route: "Route C3",
    capacity: 45,
    occupancy: 35,
    fuel: 90,
    status: "inactive",
    maintenance: "Good",
  },
  {
    id: 4,
    plate: "DL-04-AB-2024",
    route: "Route A2",
    capacity: 50,
    occupancy: 48,
    fuel: 25,
    status: "active",
    maintenance: "Critical",
  },
]

export default function VehicleManagement() {
  return (
    <div className="space-y-4">
      {VEHICLES.map((vehicle, idx) => (
        <motion.div
          key={vehicle.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          className="bg-gradient-to-r from-slate-800/50 to-slate-900/50 border border-purple-500/30 rounded-xl p-6 hover:border-cyan-400/50 transition-all backdrop-blur-xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-4">
            <div>
              <p className="text-gray-400 text-sm mb-1">License Plate</p>
              <p className="text-lg font-bold text-white">{vehicle.plate}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm mb-1">Route</p>
              <p className="text-lg font-bold text-white">{vehicle.route}</p>
            </div>
            <div>
              <p className="text-gray-400 text-sm mb-1">Occupancy</p>
              <div className="flex items-center gap-2">
                <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-orange-500 to-cyan-400"
                    style={{ width: `${(vehicle.occupancy / vehicle.capacity) * 100}%` }}
                  />
                </div>
                <p className="text-lg font-bold text-cyan-400">
                  {vehicle.occupancy}/{vehicle.capacity}
                </p>
              </div>
            </div>
            <div>
              <p className="text-gray-400 text-sm mb-1">Fuel</p>
              <div className="flex items-center gap-2">
                <Fuel className="w-4 h-4 text-orange-500" />
                <span className="text-lg font-bold text-white">{vehicle.fuel}%</span>
              </div>
            </div>
            <div className="flex items-end gap-2">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 hover:bg-cyan-500/20 rounded-lg text-cyan-400 transition-colors"
              >
                <Edit2 className="w-5 h-5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 hover:bg-red-500/20 rounded-lg text-red-400 transition-colors"
              >
                <Trash2 className="w-5 h-5" />
              </motion.button>
            </div>
          </div>

          <div className="flex items-center gap-4 pt-4 border-t border-purple-500/20">
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${
                vehicle.status === "active" ? "bg-cyan-500/20 text-cyan-400" : "bg-slate-700/50 text-gray-400"
              }`}
            >
              <Zap className="w-3 h-3" /> {vehicle.status}
            </span>
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${
                vehicle.maintenance === "Good"
                  ? "bg-green-500/20 text-green-400"
                  : vehicle.maintenance === "Alert"
                    ? "bg-orange-500/20 text-orange-400"
                    : "bg-red-500/20 text-red-400"
              }`}
            >
              {vehicle.maintenance === "Good" && <CheckCircle className="w-3 h-3" />}
              {vehicle.maintenance !== "Good" && <AlertTriangle className="w-3 h-3" />}
              {vehicle.maintenance}
            </span>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
