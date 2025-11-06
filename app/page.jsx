"use client"

import { useState, useEffect } from "react"
import LandingPage from "./landing/page"

export default function Home() {
  const [appState, setAppState] = useState("loading")
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userRole, setUserRole] = useState(null)
  const [userData, setUserData] = useState(null)

  useEffect(() => {
    const checkAuthState = () => {
      const savedAuth = localStorage.getItem("ctmsAuth")
      setAppState("landing")
    }
    checkAuthState()
  }, [])

  if (appState === "loading" || appState === "landing") {
    return <LandingPage onGetStarted={() => setAppState("landing")} />
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white mb-4">Welcome to CTMS 2.0</h1>
        <p className="text-gray-300 mb-8">College Transport Management System</p>
        <button
          onClick={() => setAppState("login")}
          className="px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
        >
          Get Started
        </button>
      </div>
    </div>
  )
}
