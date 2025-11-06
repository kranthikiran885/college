"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { LogOut, MapPin, Clock, Bus, AlertCircle, QrCode, Heart, Users, Star } from "lucide-react"
import SocketListener from "../notifications/socket-listener"
import { useETACalculation } from "@/lib/socket-client"

export default function StudentApp({ userData, onLogout }) {
  const [selectedTrip, setSelectedTrip] = useState(null)
  const [showQR, setShowQR] = useState(false)
  const [bookingStep, setBookingStep] = useState("list")
  const [favorites, setFavorites] = useState([])

  const upcomingTrips = [
    {
      id: 1,
      route: "Route A1",
      departure: "08:00",
      arrival: "08:45",
      bus: "BUS-001",
      status: "on-time",
      driver: "Driver John",
      occupancy: 42,
      capacity: 45,
      rating: 4.8,
      image: "/gps-tracking-map-interface.jpg",
    },
    {
      id: 2,
      route: "Route A2",
      departure: "16:00",
      arrival: "16:45",
      bus: "BUS-002",
      status: "on-time",
      driver: "Driver Mike",
      occupancy: 38,
      capacity: 50,
      rating: 4.6,
      image: "/college-transport-bus-modern-dashboard-interface.jpg",
    },
  ]

  const toggleFavorite = (tripId) => {
    setFavorites((fav) => (fav.includes(tripId) ? fav.filter((f) => f !== tripId) : [...fav, tripId]))
  }

  const { eta, distance } = useETACalculation(1, 28.54, 77.39)

  return (
    <SocketListener>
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
              <p className="text-gray-400">Your rides await</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              onClick={onLogout}
              className="p-2 hover:bg-red-500/20 rounded-lg text-red-400"
            >
              <LogOut className="w-5 h-5" />
            </motion.button>
          </motion.div>

          {/* Live Bus Status with Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="relative rounded-2xl overflow-hidden mb-6 border border-purple-500/30 backdrop-blur-xl"
          >
            <img
              src="/college-transport-bus-modern-dashboard-interface.jpg"
              alt="Your Bus"
              className="w-full h-48 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 to-transparent flex items-center justify-between p-6">
              <div>
                <p className="text-sm text-gray-400">Your Bus</p>
                <p className="text-3xl font-bold text-white mb-3">BUS-001</p>
                <div className="space-y-1 text-sm">
                  <div className="flex items-center gap-2 text-cyan-400">
                    <MapPin size={16} /> Sector 12
                  </div>
                  <div className="flex items-center gap-2 text-orange-400">
                    <Clock size={16} /> ETA: {eta || "..."} mins
                  </div>
                </div>
              </div>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                className="p-4 bg-gradient-to-br from-orange-500 to-pink-500 rounded-xl"
              >
                <Bus className="w-8 h-8 text-white" />
              </motion.div>
            </div>

            {/* Progress Bar */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-900/50">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "65%" }}
                transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                className="bg-gradient-to-r from-orange-500 to-cyan-400 h-full"
              />
            </div>
          </motion.div>

          {/* Tabs */}
          <div className="flex gap-2 mb-6 bg-slate-800/50 p-2 rounded-lg border border-purple-500/30">
            {["list", "booked"].map((tab) => (
              <motion.button
                key={tab}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setBookingStep(tab)}
                className={`flex-1 py-2 rounded-lg font-semibold transition-all ${
                  bookingStep === tab
                    ? "bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg shadow-orange-500/50"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {tab === "list" ? "Available" : "Booked"}
              </motion.button>
            ))}
          </div>

          {/* Upcoming Trips */}
          {bookingStep === "list" && (
            <>
              <h2 className="text-lg font-bold text-white mb-4">Available Trips</h2>
              <div className="space-y-4 mb-6">
                {upcomingTrips.map((trip, idx) => (
                  <motion.div
                    key={trip.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * (idx + 2) }}
                    whileHover={{ y: -4 }}
                    className="bg-slate-800/50 border border-purple-500/30 rounded-xl overflow-hidden hover:border-cyan-400/50 transition-all"
                  >
                    {/* Trip Image */}
                    <div className="relative h-32 overflow-hidden">
                      <img
                        src={trip.image || "/placeholder.svg"}
                        alt={trip.route}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
                    </div>

                    {/* Trip Content */}
                    <div className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <p className="font-bold text-white text-lg">{trip.route}</p>
                          <p className="text-sm text-gray-400">{trip.driver}</p>
                        </div>
                        <motion.button
                          whileHover={{ scale: 1.2 }}
                          onClick={() => toggleFavorite(trip.id)}
                          className={`p-2 ${favorites.includes(trip.id) ? "text-orange-500" : "text-gray-500"}`}
                        >
                          <Heart className="w-5 h-5" fill={favorites.includes(trip.id) ? "currentColor" : "none"} />
                        </motion.button>
                      </div>

                      <div className="space-y-2 text-sm mb-4">
                        <div className="flex items-center justify-between text-gray-300">
                          <span>
                            ⏰ {trip.departure} - {trip.arrival}
                          </span>
                          <div className="flex items-center gap-1">
                            <Star size={14} className="text-yellow-400" />
                            <span className="text-yellow-400">{trip.rating}</span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-cyan-400">
                          <span className="flex items-center gap-1">
                            <Users size={14} /> {trip.occupancy}/{trip.capacity} seats
                          </span>
                          <div className="w-24 h-1 bg-slate-700 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-orange-500 to-cyan-400"
                              style={{ width: `${(trip.occupancy / trip.capacity) * 100}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedTrip(trip)}
                        className="w-full bg-gradient-to-r from-orange-500 to-pink-500 text-white py-2 rounded-lg font-semibold hover:shadow-lg hover:shadow-orange-500/50 transition-all"
                      >
                        Book Now
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </>
          )}

          {bookingStep === "booked" && (
            <>
              <h2 className="text-lg font-bold text-white mb-4">Your Bookings</h2>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-slate-800/50 border border-cyan-400/30 rounded-xl p-4 mb-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="font-bold text-white text-lg">Route A1</p>
                    <p className="text-sm text-gray-400">Tomorrow, 08:00</p>
                  </div>
                  <span className="px-3 py-1 bg-cyan-500/20 text-cyan-400 text-xs font-bold rounded-full">
                    Confirmed
                  </span>
                </div>
                <div className="space-y-2 text-sm text-gray-300 mb-4">
                  <div>🚌 BUS-001 • Driver John</div>
                  <div>🎫 Seat: C-12</div>
                  <div>📍 Pickup: 08:00 AM</div>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowQR(true)}
                  className="w-full bg-cyan-500 text-white py-2 rounded-lg font-semibold hover:bg-cyan-600 flex items-center justify-center gap-2 transition-all"
                >
                  <QrCode className="w-4 h-4" />
                  Show QR Code
                </motion.button>
              </motion.div>
            </>
          )}

          {/* Quick Actions */}
          <h2 className="text-lg font-bold text-white mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-3 mb-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowQR(true)}
              className="bg-slate-800/50 border border-purple-500/30 rounded-xl p-4 flex flex-col items-center gap-2 hover:border-cyan-400/50 transition-all"
            >
              <QrCode className="w-6 h-6 text-cyan-400" />
              <span className="text-xs text-gray-300">Digital Pass</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-slate-800/50 border border-purple-500/30 rounded-xl p-4 flex flex-col items-center gap-2 hover:border-orange-500/50 transition-all"
            >
              <AlertCircle className="w-6 h-6 text-orange-500" />
              <span className="text-xs text-gray-300">Report Issue</span>
            </motion.button>
          </div>

          {/* QR Code Modal */}
          {showQR && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => setShowQR(false)}
              className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-card rounded-2xl p-6 max-w-sm"
              >
                <p className="text-center text-muted-foreground mb-4">Your Digital Pass</p>
                <div className="bg-white p-4 rounded-lg mb-4 flex items-center justify-center">
                  <svg className="w-64 h-64" viewBox="0 0 200 200">
                    {/* Simplified QR code */}
                    <rect x="20" y="20" width="10" height="10" fill="black" />
                    <rect x="40" y="20" width="10" height="10" fill="black" />
                    <rect x="60" y="20" width="10" height="10" fill="black" />
                    <rect x="20" y="40" width="10" height="10" fill="black" />
                    <rect x="60" y="40" width="10" height="10" fill="black" />
                    <rect x="20" y="60" width="10" height="10" fill="black" />
                    <rect x="40" y="60" width="10" height="10" fill="black" />
                    <rect x="60" y="60" width="10" height="10" fill="black" />
                  </svg>
                </div>
                <p className="text-center text-sm text-foreground font-semibold mb-4">Booking ID: BK-2024-001</p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowQR(false)}
                  className="w-full bg-primary text-primary-foreground py-2 rounded-lg font-semibold"
                >
                  Close
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </div>
      </div>
    </SocketListener>
  )
}
