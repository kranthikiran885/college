"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import DriverApp from "@/components/apps/driver-app"

export default function DriverDashboardPage() {
  const router = useRouter()
  const [userData, setUserData] = useState(null)

  useEffect(() => {
    const authData = localStorage.getItem("ctmsAuth")
    if (!authData) {
      router.push("/auth")
      return
    }

    const { role, user } = JSON.parse(authData)
    if (role !== "driver") {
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

  return <DriverApp userData={userData} onLogout={handleLogout} />
}
