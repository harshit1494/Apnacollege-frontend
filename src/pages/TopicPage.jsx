"use client"

import { useState, useEffect } from "react"
import { useParams, Link } from "react-router-dom"
import axios from "axios"
import { Card, CardContent } from "../components/ui/card"
import { Button } from "../components/ui/button"
import { Checkbox } from "../components/ui/checkbox"
import { Progress } from "../components/ui/progress"
import { Badge } from "../components/ui/badge"
import { useToast } from "../hooks/use-toast"
import { ArrowLeft, Youtube, BookOpen, Code, CheckCircle, Trophy, Target, ExternalLink } from "lucide-react"

const TopicPage = () => {
  const { id } = useParams()
  const [topic, setTopic] = useState(null)
  const [userProgress, setUserProgress] = useState([])
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    fetchTopicData()
    fetchUserProgress()
  }, [id])

  const fetchTopicData = async () => {
    try {
      const response = await axios.get(`/api/dsa/topics/${id}`)
      setTopic(response.data)
    } catch (error) {
      console.error("Error fetching topic:", error)
      toast({
        title: "Error",
        description: "Failed to load topic data",
        variant: "destructive",
      })
    }
  }

  const fetchUserProgress = async () => {
    try {
      const response = await axios.get("/api/progress")
      setUserProgress(response.data)
    } catch (error) {
      console.error("Error fetching progress:", error)
    } finally {
      setLoading(false)
    }
  }

  const toggleProblemProgress = async (problemId) => {
    try {
      const response = await axios.post(`/api/progress/toggle/${problemId}`)

      // Update local progress state
      const updatedProgress = [...userProgress]
      const existingIndex = updatedProgress.findIndex((p) => p.problemId._id === problemId || p.problemId === problemId)

      if (existingIndex >= 0) {
        updatedProgress[existingIndex] = response.data.progress
      } else {
        updatedProgress.push(response.data.progress)
      }

      setUserProgress(updatedProgress)

      toast({
        title: "Progress Updated",
        description: response.data.progress.completed ? "Problem marked as completed!" : "Problem marked as incomplete",
      })
    } catch (error) {
      console.error("Error updating progress:", error)
      toast({
        title: "Error",
        description: "Failed to update progress",
        variant: "destructive",
      })
    }
  }

  const isProblemCompleted = (problemId) => {
    const progress = userProgress.find((p) => (p.problemId._id || p.problemId) === problemId)
    return progress?.completed || false
  }

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Easy":
        return "bg-emerald-100 text-emerald-700 border-emerald-200 hover:bg-emerald-200"
      case "Medium":
        return "bg-amber-100 text-amber-700 border-amber-200 hover:bg-amber-200"
      case "Hard":
        return "bg-rose-100 text-rose-700 border-rose-200 hover:bg-rose-200"
      default:
        return "bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200"
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted/30">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-accent border-t-transparent mx-auto"></div>
          <p className="text-muted-foreground animate-pulse">Loading topic details...</p>
        </div>
      </div>
    )
  }

  if (!topic) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-muted/30">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <BookOpen className="w-8 h-8 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-bold text-foreground">Topic not found</h2>
          <p className="text-muted-foreground">The topic you're looking for doesn't exist or has been removed.</p>
          <Link to="/dashboard">
            <Button className="bg-accent hover:bg-accent/90">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  const completedCount = topic.problems?.filter((p) => isProblemCompleted(p._id)).length || 0
  const totalCount = topic.problems?.length || 0
  const progressPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Link to="/dashboard">
            <Button variant="ghost" className="mb-6 hover:bg-accent/10 transition-colors duration-200">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </Button>
          </Link>

          <div className="space-y-6">
            <div className="flex items-start space-x-6">
              <div className="p-4 bg-accent/10 rounded-2xl">
                <div className="text-3xl">{topic.icon || <BookOpen className="w-8 h-8 text-accent" />}</div>
              </div>
              <div className="flex-1">
                <h1 className="text-4xl font-bold text-foreground mb-2">{topic.title}</h1>
                <p className="text-lg text-muted-foreground leading-relaxed">{topic.description}</p>
              </div>
            </div>

            <Card className="relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-transparent"></div>
              <CardContent className="pt-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <Target className="w-5 h-5 text-accent" />
                      <h3 className="text-lg font-semibold text-foreground">Progress Overview</h3>
                    </div>
                    <div className="text-3xl font-bold text-accent">{progressPercentage}%</div>
                    <p className="text-sm text-muted-foreground">
                      {completedCount} of {totalCount} problems completed
                    </p>
                  </div>

                  <div className="space-y-3">
                    <Progress value={progressPercentage} className="h-3" />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>Started</span>
                      <span>In Progress</span>
                      <span>Mastered</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-center">
                    {progressPercentage === 100 ? (
                      <div className="flex items-center gap-2 text-emerald-600">
                        <Trophy className="w-6 h-6" />
                        <span className="font-semibold">Topic Mastered!</span>
                      </div>
                    ) : (
                      <div className="text-center">
                        <div className="text-2xl font-bold text-foreground">{totalCount - completedCount}</div>
                        <div className="text-sm text-muted-foreground">problems remaining</div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Practice Problems</h2>
              <p className="text-muted-foreground">Master each concept step by step</p>
            </div>
            <Badge variant="secondary" className="text-sm px-3 py-1">
              {totalCount} problems
            </Badge>
          </div>

          <div className="space-y-4">
            {topic.problems?.map((problem, index) => {
              const isCompleted = isProblemCompleted(problem._id)

              return (
                <Card
                  key={problem._id}
                  className={`group transition-all duration-300 hover:shadow-lg border-0 relative overflow-hidden ${
                    isCompleted
                      ? "bg-emerald-50/50 border-emerald-200/50"
                      : "bg-card/50 backdrop-blur-sm hover:bg-card/80"
                  }`}
                >
                  <div
                    className={`absolute inset-0 transition-opacity duration-300 ${
                      isCompleted
                        ? "bg-gradient-to-r from-emerald-500/5 to-transparent"
                        : "bg-gradient-to-r from-accent/5 via-transparent to-primary/5 opacity-0 group-hover:opacity-100"
                    }`}
                  ></div>

                  <CardContent className="pt-6">
                    <div className="flex items-start space-x-4">
                      <div className="flex items-center pt-1">
                        <Checkbox
                          checked={isCompleted}
                          onCheckedChange={() => toggleProblemProgress(problem._id)}
                          className="w-5 h-5 border-2 data-[state=checked]:bg-emerald-600 data-[state=checked]:border-emerald-600"
                        />
                      </div>

                      <div className="flex-1 space-y-4">
                        <div className="flex items-start justify-between">
                          <div className="space-y-2 flex-1">
                            <div className="flex items-center gap-3 flex-wrap">
                              <h3
                                className={`text-xl font-semibold transition-colors duration-200 ${
                                  isCompleted
                                    ? "line-through text-muted-foreground"
                                    : "text-foreground group-hover:text-accent"
                                }`}
                              >
                                {index + 1}. {problem.title}
                              </h3>
                              <Badge
                                variant="outline"
                                className={`text-xs px-3 py-1 font-medium transition-colors duration-200 ${getDifficultyColor(problem.difficulty)}`}
                              >
                                {problem.difficulty}
                              </Badge>
                            </div>
                            <p className="text-muted-foreground leading-relaxed">{problem.description}</p>
                          </div>

                          {isCompleted && (
                            <div className="flex items-center gap-2 text-emerald-600 animate-fade-in">
                              <CheckCircle className="w-6 h-6" />
                              <span className="text-sm font-medium">Completed</span>
                            </div>
                          )}
                        </div>

                        <div className="flex flex-wrap gap-3">
                          {problem.youtubeLink && (
                            <Button
                              variant="outline"
                              size="sm"
                              asChild
                              className="text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300 transition-all duration-200 bg-transparent"
                            >
                              <a href={problem.youtubeLink} target="_blank" rel="noopener noreferrer">
                                <Youtube className="w-4 h-4 mr-2" />
                                Watch Tutorial
                                <ExternalLink className="w-3 h-3 ml-1" />
                              </a>
                            </Button>
                          )}

                          {problem.leetcodeLink && (
                            <Button
                              variant="outline"
                              size="sm"
                              asChild
                              className="text-orange-600 border-orange-200 hover:bg-orange-50 hover:border-orange-300 transition-all duration-200 bg-transparent"
                            >
                              <a href={problem.leetcodeLink} target="_blank" rel="noopener noreferrer">
                                <Code className="w-4 h-4 mr-2" />
                                Solve on LeetCode
                                <ExternalLink className="w-3 h-3 ml-1" />
                              </a>
                            </Button>
                          )}

                          {problem.codeforcesLink && (
                            <Button
                              variant="outline"
                              size="sm"
                              asChild
                              className="text-blue-600 border-blue-200 hover:bg-blue-50 hover:border-blue-300 transition-all duration-200 bg-transparent"
                            >
                              <a href={problem.codeforcesLink} target="_blank" rel="noopener noreferrer">
                                <Code className="w-4 h-4 mr-2" />
                                Codeforces
                                <ExternalLink className="w-3 h-3 ml-1" />
                              </a>
                            </Button>
                          )}

                          {problem.articleLink && (
                            <Button
                              variant="outline"
                              size="sm"
                              asChild
                              className="text-purple-600 border-purple-200 hover:bg-purple-50 hover:border-purple-300 transition-all duration-200 bg-transparent"
                            >
                              <a href={problem.articleLink} target="_blank" rel="noopener noreferrer">
                                <BookOpen className="w-4 h-4 mr-2" />
                                Read Article
                                <ExternalLink className="w-3 h-3 ml-1" />
                              </a>
                            </Button>
                          )}
                        </div>

                        {problem.tags && problem.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {problem.tags.map((tag, tagIndex) => (
                              <Badge key={tagIndex} variant="secondary" className="text-xs px-2 py-1">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {progressPercentage === 100 && (
          <div className="mt-12 text-center">
            <Card className="max-w-md mx-auto bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-200">
              <CardContent className="pt-6">
                <Trophy className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-emerald-800 mb-2">Congratulations!</h3>
                <p className="text-emerald-700">
                  You've mastered all problems in this topic. Ready for the next challenge?
                </p>
                <Link to="/dashboard" className="inline-block mt-4">
                  <Button className="bg-emerald-600 hover:bg-emerald-700">Explore More Topics</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}

export default TopicPage
