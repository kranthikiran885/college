"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import AdminDashboard from "@/components/dashboards/admin-dashboard"

export default function AdminDashboardPage() {
  const router = useRouter()
  const [userData, setUserData] = useState(null)

  useEffect(() => {
    const authData = localStorage.getItem("ctmsAuth")
    if (!authData) {
      router.push("/auth")
      return
    }

    const { role, user } = JSON.parse(authData)
    if (role !== "admin") {
      router.push(`/dashboard/${role}`)
      return
    }

    setUserData(user)
  }, [router])

  const handleLogout = () => {
    localStorage.removeItem("ctmsAuth")
    router.push("/")
  }

  if (!userData) return null

  return <AdminDashboard userData={userData} onLogout={handleLogout} />
}
