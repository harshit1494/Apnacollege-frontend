"use client"

import { useState } from "react"
import { useAuth } from "../contexts/AuthContext"
import { Button } from "../components/ui/button"
import { Input } from "../components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card"
import { useToast } from "../hooks/use-toast"
import { BookOpen, Code, Target, Zap, ArrowRight, CheckCircle } from "lucide-react"

const LoginPage = () => {
  const [isLogin, setIsLogin] = useState(true)
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  })
  const [loading, setLoading] = useState(false)
  const { login, register } = useAuth()
  const { toast } = useToast()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      let result
      if (isLogin) {
        result = await login(formData.email, formData.password)
      } else {
        result = await register(formData.username, formData.email, formData.password)
      }

      if (!result.success) {
        toast({
          title: "Error",
          description: result.error,
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30 flex items-center justify-center p-4">
      <div className="w-full max-w-7xl grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 text-center lg:text-left">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 rounded-full text-accent font-medium text-sm animate-fade-in">
              <Zap className="w-4 h-4" />
              Trusted by 10,000+ developers
            </div>

            <h1 className="text-5xl lg:text-7xl font-bold text-foreground leading-tight animate-slide-up">
              Master DSA with
              <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent block mt-2">
                Structured Learning
              </span>
            </h1>

            <p
              className="text-xl text-muted-foreground max-w-2xl leading-relaxed animate-slide-up"
              style={{ animationDelay: "0.1s" }}
            >
              Your comprehensive guide to Data Structures and Algorithms. Track progress, access curated problems, and
              excel in coding interviews with our proven methodology.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            <div
              className="group p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 hover:shadow-lg transition-all duration-300 animate-slide-up"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="w-14 h-14 bg-gradient-to-br from-accent/20 to-accent/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <BookOpen className="w-7 h-7 text-accent" />
              </div>
              <h3 className="font-bold text-lg text-foreground mb-2">Structured Curriculum</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Carefully organized topics covering all essential DSA concepts from basics to advanced
              </p>
            </div>

            <div
              className="group p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 hover:shadow-lg transition-all duration-300 animate-slide-up"
              style={{ animationDelay: "0.3s" }}
            >
              <div className="w-14 h-14 bg-gradient-to-br from-emerald-500/20 to-emerald-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Code className="w-7 h-7 text-emerald-600" />
              </div>
              <h3 className="font-bold text-lg text-foreground mb-2">Curated Problems</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Hand-picked problems with video tutorials, articles, and multiple platform links
              </p>
            </div>

            <div
              className="group p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 hover:shadow-lg transition-all duration-300 animate-slide-up"
              style={{ animationDelay: "0.4s" }}
            >
              <div className="w-14 h-14 bg-gradient-to-br from-amber-500/20 to-amber-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Target className="w-7 h-7 text-amber-600" />
              </div>
              <h3 className="font-bold text-lg text-foreground mb-2">Progress Tracking</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Visual progress tracking with detailed analytics to monitor your learning journey
              </p>
            </div>
          </div>

          <div
            className="flex flex-wrap items-center justify-center lg:justify-start gap-8 pt-8 animate-fade-in"
            style={{ animationDelay: "0.5s" }}
          >
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">500+</div>
              <div className="text-sm text-muted-foreground">Curated Problems</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">15+</div>
              <div className="text-sm text-muted-foreground">DSA Topics</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">95%</div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </div>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <Card
            className="w-full max-w-md bg-card/80 backdrop-blur-sm border-0 shadow-2xl animate-slide-up"
            style={{ animationDelay: "0.6s" }}
          >
            <CardHeader className="space-y-2 text-center">
              <CardTitle className="text-3xl font-bold bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
                {isLogin ? "Welcome Back" : "Join the Community"}
              </CardTitle>
              <CardDescription className="text-base">
                {isLogin ? "Continue your DSA mastery journey" : "Start your structured learning adventure"}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              <form onSubmit={handleSubmit} className="space-y-5">
                {!isLogin && (
                  <div className="space-y-2">
                    <label htmlFor="username" className="text-sm font-semibold text-foreground">
                      Username
                    </label>
                    <Input
                      id="username"
                      name="username"
                      type="text"
                      placeholder="Choose a username"
                      value={formData.username}
                      onChange={handleInputChange}
                      required={!isLogin}
                      className="h-12 bg-background/50 border-border/50 focus:border-accent transition-colors duration-200"
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-semibold text-foreground">
                    Email Address
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="h-12 bg-background/50 border-border/50 focus:border-accent transition-colors duration-200"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="password" className="text-sm font-semibold text-foreground">
                    Password
                  </label>
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleInputChange}
                    required
                    className="h-12 bg-background/50 border-border/50 focus:border-accent transition-colors duration-200"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 bg-accent hover:bg-accent/90 text-accent-foreground font-semibold text-base transition-all duration-200 hover:shadow-lg"
                  disabled={loading}
                >
                  {loading ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-accent-foreground/30 border-t-accent-foreground rounded-full animate-spin"></div>
                      Please wait...
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      {isLogin ? "Sign In" : "Create Account"}
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  )}
                </Button>
              </form>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border/50"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-card text-muted-foreground">or</span>
                </div>
              </div>

              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-accent hover:text-accent/80 font-medium transition-colors duration-200 hover:underline"
                >
                  {isLogin ? "Don't have an account? Create one" : "Already have an account? Sign in"}
                </button>
              </div>

              <div className="flex items-center justify-center gap-4 pt-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <CheckCircle className="w-3 h-3 text-emerald-600" />
                  <span>Secure & Private</span>
                </div>
                <div className="flex items-center gap-1">
                  <CheckCircle className="w-3 h-3 text-emerald-600" />
                  <span>Always Free</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>ll
      </div>
    </div>
  )
}

export default LoginPage
