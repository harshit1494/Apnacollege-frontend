"use client"

import { useState, useEffect } from "react"
import axios from "axios"
import { Card } from "../components/ui/card"
import { Progress } from "../components/ui/progress"
import { useToast } from "../hooks/use-toast"

const ProgressPage = () => {
  const [stats, setStats] = useState({
    totalProblems: 0,
    completedProblems: 0,
    easyCompleted: 0,
    mediumCompleted: 0,
    hardCompleted: 0,
  })
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    fetchProgressData()
  }, [])

  const fetchProgressData = async () => {
    try {
      const token = localStorage.getItem("token")
      const config = {
        headers: { Authorization: `Bearer ${token}` },
      }

      const response = await axios.get("http://localhost:5000/api/dsa/topics", config)
      const topics = response.data

      let totalProblems = 0
      let completedProblems = 0
      let easyCompleted = 0
      let mediumCompleted = 0
      let hardCompleted = 0

      topics.forEach((topic) => {
        topic.problems.forEach((problem) => {
          totalProblems++
          // For now, we'll simulate some completed problems
          // In a real app, you'd track this in the database
          if (Math.random() > 0.7) {
            completedProblems++
            const difficulty = problem.difficulty?.toLowerCase()
            if (difficulty === "easy") easyCompleted++
            else if (difficulty === "medium") mediumCompleted++
            else if (difficulty === "hard") hardCompleted++
          }
        })
      })

      setStats({
        totalProblems,
        completedProblems,
        easyCompleted,
        mediumCompleted,
        hardCompleted,
      })
    } catch (error) {
      console.error("Error fetching progress data:", error)
      toast({
        title: "Error",
        description: "Failed to load progress data",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const progressPercentage = stats.totalProblems > 0 ? (stats.completedProblems / stats.totalProblems) * 100 : 0

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-2xl font-bold">Progress</h1>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid gap-6">
          <Card className="p-6">
            <h2 className="text-2xl font-bold mb-6">Overall Progress</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-lg font-medium">Problems Solved</span>
                <span className="text-2xl font-bold text-blue-600">
                  {stats.completedProblems} / {stats.totalProblems}
                </span>
              </div>
              <Progress value={progressPercentage} className="h-3" />
              <p className="text-sm text-gray-600">{progressPercentage.toFixed(1)}% Complete</p>
            </div>
          </Card>

          <div className="grid md:grid-cols-3 gap-4">
            <Card className="p-4">
              <h3 className="font-semibold text-green-600 mb-2">Easy</h3>
              <p className="text-2xl font-bold">{stats.easyCompleted}</p>
            </Card>
            <Card className="p-4">
              <h3 className="font-semibold text-yellow-600 mb-2">Medium</h3>
              <p className="text-2xl font-bold">{stats.mediumCompleted}</p>
            </Card>
            <Card className="p-4">
              <h3 className="font-semibold text-red-600 mb-2">Hard</h3>
              <p className="text-2xl font-bold">{stats.hardCompleted}</p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProgressPage
