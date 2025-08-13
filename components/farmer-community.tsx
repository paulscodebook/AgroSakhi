"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MessageCircle, TrendingUp, Award, Send, Heart, Share2, Verified } from "lucide-react"
import { agroBlockchain } from "@/lib/blockchain"
import { getTranslation, type Language } from "@/lib/translations"

interface CommunityPost {
  id: string
  author: string
  location: string
  content: string
  category: "question" | "tip" | "success" | "market"
  timestamp: Date
  likes: number
  replies: number
  verified: boolean
  blockchainHash?: string
}

interface FarmerProfile {
  name: string
  location: string
  experience: number
  crops: string[]
  reputation: number
  verified: boolean
}

interface FarmerCommunityProps {
  language: Language
  currentFarmer: FarmerProfile
}

export function FarmerCommunity({ language, currentFarmer }: FarmerCommunityProps) {
  const t = getTranslation(language)
  const [posts, setPosts] = useState<CommunityPost[]>([])
  const [newPost, setNewPost] = useState("")
  const [newPostCategory, setNewPostCategory] = useState<"question" | "tip" | "success" | "market">("question")
  const [activeTab, setActiveTab] = useState("feed")

  // Mock community data
  useEffect(() => {
    const mockPosts: CommunityPost[] = [
      {
        id: "1",
        author: language === "hi" ? "राजेश कुमार" : "Rajesh Kumar",
        location: language === "hi" ? "पंजाब" : "Punjab",
        content:
          language === "hi"
            ? "धान की फसल में भूरे धब्बे दिख रहे हैं। क्या यह ब्लास्ट रोग है? कोई सलाह दे सकता है?"
            : "Brown spots appearing on rice crop. Is this blast disease? Can anyone advise?",
        category: "question",
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        likes: 12,
        replies: 8,
        verified: true,
        blockchainHash: "0x1a2b3c...",
      },
      {
        id: "2",
        author: language === "hi" ? "सुनीता देवी" : "Sunita Devi",
        location: language === "hi" ? "हरियाणा" : "Haryana",
        content:
          language === "hi"
            ? "नीम का तेल और हल्दी का मिश्रण कीटों के लिए बहुत प्रभावी है। 15 दिन में बेहतर परिणाम मिले।"
            : "Neem oil and turmeric mixture is very effective for pests. Got better results in 15 days.",
        category: "tip",
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
        likes: 28,
        replies: 15,
        verified: true,
        blockchainHash: "0x2b3c4d...",
      },
      {
        id: "3",
        author: language === "hi" ? "अमित शर्मा" : "Amit Sharma",
        location: language === "hi" ? "उत्तर प्रदेश" : "Uttar Pradesh",
        content:
          language === "hi"
            ? "इस साल गेहूं की पैदावार 25% बढ़ी! ड्रिप इरिगेशन और जैविक खाद का कमाल।"
            : "Wheat yield increased by 25% this year! Magic of drip irrigation and organic fertilizer.",
        category: "success",
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
        likes: 45,
        replies: 22,
        verified: true,
        blockchainHash: "0x3c4d5e...",
      },
      {
        id: "4",
        author: language === "hi" ? "प्रीति पटेल" : "Preeti Patel",
        location: language === "hi" ? "गुजरात" : "Gujarat",
        content:
          language === "hi"
            ? "कपास का भाव आज ₹6,200 प्रति क्विंटल मिल रहा है। अहमदाबाद मंडी में अच्छी डिमांड है।"
            : "Cotton price is ₹6,200 per quintal today. Good demand in Ahmedabad market.",
        category: "market",
        timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
        likes: 18,
        replies: 6,
        verified: false,
        blockchainHash: "0x4d5e6f...",
      },
    ]
    setPosts(mockPosts)
  }, [language])

  const handlePostSubmit = async () => {
    if (!newPost.trim()) return

    const post: CommunityPost = {
      id: Date.now().toString(),
      author: currentFarmer.name,
      location: currentFarmer.location,
      content: newPost,
      category: newPostCategory,
      timestamp: new Date(),
      likes: 0,
      replies: 0,
      verified: currentFarmer.verified,
    }

    try {
      // Add to blockchain
      const blockchainRecord = await agroBlockchain.addRecord("farmer_community", "post", {
        postId: post.id,
        author: post.author,
        content: post.content,
        category: post.category,
        timestamp: post.timestamp.getTime(),
      })

      post.blockchainHash = blockchainRecord.hash

      setPosts((prev) => [post, ...prev])
      setNewPost("")
    } catch (error) {
      console.error("Failed to post to community:", error)
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "question":
        return "❓"
      case "tip":
        return "💡"
      case "success":
        return "🎉"
      case "market":
        return "📈"
      default:
        return "📝"
    }
  }

  const getCategoryLabel = (category: string) => {
    const labels = {
      question: language === "hi" ? "प्रश्न" : "Question",
      tip: language === "hi" ? "सुझाव" : "Tip",
      success: language === "hi" ? "सफलता" : "Success",
      market: language === "hi" ? "बाज़ार" : "Market",
    }
    return labels[category as keyof typeof labels] || category
  }

  const formatTimeAgo = (date: Date) => {
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) {
      return language === "hi" ? "अभी" : "Now"
    } else if (diffInHours < 24) {
      return language === "hi" ? `${diffInHours} घंटे पहले` : `${diffInHours}h ago`
    } else {
      const days = Math.floor(diffInHours / 24)
      return language === "hi" ? `${days} दिन पहले` : `${days}d ago`
    }
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">
          {language === "hi" ? "किसान समुदाय" : "Farmer Community"}
        </h2>
        <p className="text-slate-600">
          {language === "hi" ? "ब्लॉकचेन पर सुरक्षित किसान नेटवर्क" : "Secure farmer network on blockchain"}
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="feed">
            <MessageCircle className="w-4 h-4 mr-2" />
            {language === "hi" ? "फीड" : "Feed"}
          </TabsTrigger>
          <TabsTrigger value="tips">
            <Award className="w-4 h-4 mr-2" />
            {language === "hi" ? "सुझाव" : "Tips"}
          </TabsTrigger>
          <TabsTrigger value="market">
            <TrendingUp className="w-4 h-4 mr-2" />
            {language === "hi" ? "बाज़ार" : "Market"}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="feed" className="space-y-4">
          {/* New Post Card */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">
                {language === "hi" ? "समुदाय के साथ साझा करें" : "Share with Community"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-2">
                {(["question", "tip", "success", "market"] as const).map((category) => (
                  <Button
                    key={category}
                    variant={newPostCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setNewPostCategory(category)}
                    className="text-xs"
                  >
                    {getCategoryIcon(category)} {getCategoryLabel(category)}
                  </Button>
                ))}
              </div>

              <Textarea
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder={
                  language === "hi" ? "अपना अनुभव, प्रश्न या सुझाव साझा करें..." : "Share your experience, question or tip..."
                }
                className="min-h-[100px]"
              />

              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Verified className="w-4 h-4 text-green-500" />
                  {language === "hi" ? "ब्लॉकचेन पर सुरक्षित" : "Secured on blockchain"}
                </div>
                <Button onClick={handlePostSubmit} disabled={!newPost.trim()}>
                  <Send className="w-4 h-4 mr-2" />
                  {language === "hi" ? "पोस्ट करें" : "Post"}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Community Posts */}
          <div className="space-y-4">
            {posts.map((post) => (
              <Card key={post.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <Avatar>
                      <AvatarFallback className="bg-green-100 text-green-700">{post.author.charAt(0)}</AvatarFallback>
                    </Avatar>

                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-slate-800">{post.author}</h4>
                        {post.verified && <Verified className="w-4 h-4 text-blue-500" />}
                        <span className="text-sm text-slate-500">• {post.location}</span>
                        <span className="text-sm text-slate-400">• {formatTimeAgo(post.timestamp)}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="text-xs">
                          {getCategoryIcon(post.category)} {getCategoryLabel(post.category)}
                        </Badge>
                        {post.blockchainHash && (
                          <Badge variant="outline" className="text-xs">
                            <Verified className="w-3 h-3 mr-1" />
                            {language === "hi" ? "सत्यापित" : "Verified"}
                          </Badge>
                        )}
                      </div>

                      <p className="text-slate-700 leading-relaxed">{post.content}</p>

                      <div className="flex items-center gap-4 pt-2">
                        <Button variant="ghost" size="sm" className="text-slate-500 hover:text-red-500">
                          <Heart className="w-4 h-4 mr-1" />
                          {post.likes}
                        </Button>
                        <Button variant="ghost" size="sm" className="text-slate-500 hover:text-blue-500">
                          <MessageCircle className="w-4 h-4 mr-1" />
                          {post.replies}
                        </Button>
                        <Button variant="ghost" size="sm" className="text-slate-500 hover:text-green-500">
                          <Share2 className="w-4 h-4 mr-1" />
                          {language === "hi" ? "साझा करें" : "Share"}
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="tips" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{language === "hi" ? "किसानों के सफल तरीके" : "Successful Farming Techniques"}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    farmer: language === "hi" ? "सुनीता देवी, हरियाणा" : "Sunita Devi, Haryana",
                    technique:
                      language === "hi"
                        ? "ड्रिप इरिगेशन से 40% पानी की बचत और 25% अधिक उत्पादन"
                        : "40% water savings and 25% higher yield with drip irrigation",
                    revenue: language === "hi" ? "₹50,000 अतिरिक्त आय" : "₹50,000 additional income",
                    icon: "💧",
                  },
                  {
                    farmer: language === "hi" ? "राजेश कुमार, पंजाब" : "Rajesh Kumar, Punjab",
                    technique:
                      language === "hi"
                        ? "जैविक खाद और नीम तेल से कीट नियंत्रण, रसायन की लागत 60% कम"
                        : "Organic fertilizer and neem oil for pest control, 60% less chemical cost",
                    revenue: language === "hi" ? "₹35,000 लागत बचत" : "₹35,000 cost savings",
                    icon: "🌱",
                  },
                  {
                    farmer: language === "hi" ? "अमित शर्मा, उत्तर प्रदेश" : "Amit Sharma, Uttar Pradesh",
                    technique:
                      language === "hi"
                        ? "मिश्रित खेती (गेहूं + मसूर) से दोगुनी आमदनी"
                        : "Intercropping (wheat + lentils) doubled the income",
                    revenue: language === "hi" ? "₹80,000 अतिरिक्त आय" : "₹80,000 additional income",
                    icon: "🌾",
                  },
                  {
                    farmer: language === "hi" ? "प्रीति पटेल, गुजरात" : "Preeti Patel, Gujarat",
                    technique:
                      language === "hi"
                        ? "सोलर पंप और स्मार्ट टाइमर से बिजली की 70% बचत"
                        : "Solar pump and smart timer saved 70% electricity cost",
                    revenue: language === "hi" ? "₹25,000 वार्षिक बचत" : "₹25,000 annual savings",
                    icon: "☀️",
                  },
                ].map((tip, index) => (
                  <div
                    key={index}
                    className="p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-200"
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-3xl">{tip.icon}</span>
                      <div className="flex-1">
                        <h4 className="font-semibold text-slate-800 mb-1">{tip.farmer}</h4>
                        <p className="text-slate-700 mb-2 leading-relaxed">{tip.technique}</p>
                        <div className="flex items-center gap-2">
                          <Badge variant="default" className="bg-green-600">
                            {tip.revenue}
                          </Badge>
                          <span className="text-sm text-slate-500">{language === "hi" ? "प्रति वर्ष" : "per year"}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="market" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>{language === "hi" ? "आज के बाज़ार भाव" : "Today's Market Prices"}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {[
                  { crop: language === "hi" ? "गेहूं" : "Wheat", price: "₹2,150", change: "+2.5%" },
                  { crop: language === "hi" ? "धान" : "Rice", price: "₹1,890", change: "-1.2%" },
                  { crop: language === "hi" ? "कपास" : "Cotton", price: "₹6,200", change: "+4.1%" },
                  { crop: language === "hi" ? "मक्का" : "Maize", price: "₹1,750", change: "+0.8%" },
                ].map((item, index) => (
                  <div key={index} className="p-3 border rounded-lg">
                    <div className="flex justify-between items-center">
                      <h4 className="font-semibold">{item.crop}</h4>
                      <Badge variant={item.change.startsWith("+") ? "default" : "destructive"}>{item.change}</Badge>
                    </div>
                    <p className="text-lg font-bold text-green-600">{item.price}</p>
                    <p className="text-sm text-slate-500">{language === "hi" ? "प्रति क्विंटल" : "per quintal"}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
