"use client"

import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import StudentApp from "@/components/apps/student-app"

export default function StudentDashboardPage() {
  const router = useRouter()
  const [userData, setUserData] = useState(null)

  useEffect(() => {
    const authData = localStorage.getItem("ctmsAuth")
    if (!authData) {
      router.push("/auth")
      return
    }

    const { role, user } = JSON.parse(authData)
    if (role !== "student") {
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

  return <StudentApp userData={userData} onLogout={handleLogout} />
}
