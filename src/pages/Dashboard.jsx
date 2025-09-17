"use client"

import { useState, useEffect } from "react"
import axios from "axios"
import { Button } from "../components/ui/button"
import { Badge } from "../components/ui/badge"
import { useToast } from "../hooks/use-toast"
import { Link } from "react-router-dom"
import { ChevronDown, ChevronUp, Youtube, BookOpen, Code, CheckCircle, Circle } from "lucide-react"

const Dashboard = () => {
  const [topics, setTopics] = useState([])
  const [problems, setProblems] = useState([])
  const [expandedTopics, setExpandedTopics] = useState({})
  const [completedProblems, setCompletedProblems] = useState(new Set())
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem("token")
      const config = {
        headers: { Authorization: `Bearer ${token}` },
      }

      const topicsResponse = await axios.get("http://localhost:5000/api/dsa/topics", config)

      console.log("[v0] API Response:", topicsResponse.data) // Debug log

      setTopics(topicsResponse.data)

      const allProblems = topicsResponse.data.flatMap((topic) =>
        topic.problems.map((problem) => ({
          ...problem,
          topicId: topic._id,
        })),
      )
      setProblems(allProblems)

      if (topicsResponse.data.length > 0) {
        setExpandedTopics({ [topicsResponse.data[0]._id]: true })
      }
    } catch (error) {
      console.error("Error fetching dashboard data:", error)
      toast({
        title: "Error",
        description: "Failed to load dashboard data",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const toggleTopic = (topicId) => {
    setExpandedTopics((prev) => ({
      ...prev,
      [topicId]: !prev[topicId],
    }))
  }

  const toggleProblemCompletion = async (problemId) => {
    try {
      const newCompletedProblems = new Set(completedProblems)
      if (completedProblems.has(problemId)) {
        newCompletedProblems.delete(problemId)
      } else {
        newCompletedProblems.add(problemId)
      }
      setCompletedProblems(newCompletedProblems)

      toast({
        title: "Success",
        description: completedProblems.has(problemId) ? "Problem marked as pending" : "Problem marked as completed",
      })
    } catch (error) {
      console.error("Error updating problem status:", error)
      toast({
        title: "Error",
        description: "Failed to update problem status",
        variant: "destructive",
      })
    }
  }

  const getProblemsForTopic = (topicId) => {
    const topic = topics.find((t) => t._id === topicId)
    return topic ? topic.problems : []
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case "easy":
        return "text-green-600"
      case "medium":
        return "text-yellow-600"
      case "hard":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent mx-auto"></div>
          <p className="text-gray-600 animate-pulse">Loading your DSA journey...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <div className="flex items-center space-x-6">
              <Link to="/profile" className="hover:text-blue-200 transition-colors">
                Profile
              </Link>
              <Link to="/topics" className="hover:text-blue-200 transition-colors">
                Topics
              </Link>
              <Link to="/progress" className="hover:text-blue-200 transition-colors">
                Progress
              </Link>
              <Button
                variant="outline"
                size="sm"
                className="border-white text-white hover:bg-white hover:text-blue-600 bg-transparent"
                onClick={() => {
                  localStorage.removeItem("token")
                  window.location.href = "/login"
                }}
              >
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-blue-600 mb-2">Topics</h2>
          <p className="text-gray-600">Explore these exciting topics!</p>
        </div>

        <div className="space-y-4">
          {topics.map((topic) => {
            const topicProblems = getProblemsForTopic(topic._id)
            const isExpanded = expandedTopics[topic._id]

            return (
              <div key={topic._id} className="bg-white rounded-lg shadow-sm border">
                <div
                  className="bg-cyan-400 text-white px-6 py-4 rounded-t-lg cursor-pointer flex items-center justify-between hover:bg-cyan-500 transition-colors"
                  onClick={() => toggleTopic(topic._id)}
                >
                  <div className="flex items-center space-x-3">
                    <h3 className="text-lg font-semibold">{topic.title}</h3>
                    <Badge className="bg-red-500 text-white text-xs px-2 py-1">Pending</Badge>
                  </div>
                  {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </div>

                {isExpanded && (
                  <div className="p-6 bg-gray-50">
                    <h4 className="text-xl font-semibold mb-4 text-gray-800">Sub Topics</h4>

                    {topicProblems.length > 0 ? (
                      <div className="overflow-x-auto">
                        <table className="w-full bg-white rounded-lg shadow-sm">
                          <thead className="bg-gray-100">
                            <tr>
                              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Name</th>
                              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">LeetCode Link</th>
                              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">YouTube Link</th>
                              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Article Link</th>
                              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Level</th>
                              <th className="px-4 py-3 text-left text-sm font-medium text-gray-700">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-200">
                            {topicProblems.map((problem) => {
                              const isCompleted = completedProblems.has(problem._id)

                              return (
                                <tr key={problem._id} className="hover:bg-gray-50">
                                  <td className="px-4 py-3">
                                    <div className="flex items-center space-x-3">
                                      <button
                                        onClick={() => toggleProblemCompletion(problem._id)}
                                        className="text-blue-500 hover:text-blue-700"
                                      >
                                        {isCompleted ? (
                                          <CheckCircle className="w-5 h-5 text-blue-500" />
                                        ) : (
                                          <Circle className="w-5 h-5" />
                                        )}
                                      </button>
                                      <span className="text-sm font-medium text-gray-900">{problem.title}</span>
                                    </div>
                                  </td>
                                  <td className="px-4 py-3">
                                    {problem.links?.leetcode && (
                                      <a
                                        href={problem.links.leetcode}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-500 hover:text-blue-700 text-sm font-medium flex items-center space-x-1"
                                      >
                                        <Code className="w-4 h-4" />
                                        <span>Practise</span>
                                      </a>
                                    )}
                                  </td>
                                  <td className="px-4 py-3">
                                    {problem.links?.youtube && (
                                      <a
                                        href={problem.links.youtube}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-500 hover:text-blue-700 text-sm font-medium flex items-center space-x-1"
                                      >
                                        <Youtube className="w-4 h-4" />
                                        <span>Watch</span>
                                      </a>
                                    )}
                                  </td>
                                  <td className="px-4 py-3">
                                    {problem.links?.article && (
                                      <a
                                        href={problem.links.article}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-blue-500 hover:text-blue-700 text-sm font-medium flex items-center space-x-1"
                                      >
                                        <BookOpen className="w-4 h-4" />
                                        <span>Read</span>
                                      </a>
                                    )}
                                  </td>
                                  <td className="px-4 py-3">
                                    <span className={`text-sm font-medium ${getDifficultyColor(problem.difficulty)}`}>
                                      {problem.difficulty?.toUpperCase() || "MEDIUM"}
                                    </span>
                                  </td>
                                  <td className="px-4 py-3">
                                    <span
                                      className={`text-sm font-medium ${isCompleted ? "text-green-600" : "text-gray-600"}`}
                                    >
                                      {isCompleted ? "Done" : "Pending"}
                                    </span>
                                  </td>
                                </tr>
                              )
                            })}
                          </tbody>
                        </table>
                      </div>
                    ) : (
                      <div className="text-center py-8 text-gray-500">
                        <p>No problems available for this topic yet.</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
