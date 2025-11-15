"use client"

import { useState, useEffect } from "react"
import { Building2, Users, MessageSquare, Calendar, Settings, Search, Bell, Plus, TrendingUp, Award, Globe, Filter, ChevronDown, Briefcase, Code, Palette, DollarSign, ShoppingCart, Heart, Zap, GraduationCap, Home, Utensils, Plane, Music, Star, Sparkles, Trophy, Crown, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"

// Categorias de negócios com ícones
const businessCategories = [
  { id: "all", name: "Todas", icon: Building2, color: "from-gray-500 to-gray-600", count: 2000 },
  { id: "tech", name: "Tecnologia", icon: Code, color: "from-blue-500 to-cyan-500", count: 450 },
  { id: "marketing", name: "Marketing", icon: TrendingUp, color: "from-purple-500 to-pink-500", count: 320 },
  { id: "design", name: "Design", icon: Palette, color: "from-orange-500 to-red-500", count: 280 },
  { id: "finance", name: "Finanças", icon: DollarSign, color: "from-green-500 to-emerald-500", count: 390 },
  { id: "ecommerce", name: "E-commerce", icon: ShoppingCart, color: "from-indigo-500 to-purple-500", count: 310 },
  { id: "health", name: "Saúde", icon: Heart, color: "from-red-500 to-pink-500", count: 240 },
  { id: "energy", name: "Energia", icon: Zap, color: "from-yellow-500 to-orange-500", count: 180 },
  { id: "education", name: "Educação", icon: GraduationCap, color: "from-blue-600 to-indigo-600", count: 270 },
  { id: "realestate", name: "Imóveis", icon: Home, color: "from-teal-500 to-cyan-500", count: 190 },
  { id: "food", name: "Alimentação", icon: Utensils, color: "from-orange-600 to-red-600", count: 220 },
  { id: "travel", name: "Turismo", icon: Plane, color: "from-sky-500 to-blue-500", count: 150 },
]

// Empresas em destaque
const featuredCompanies = [
  { 
    id: 1, 
    name: "TechCorp Solutions", 
    category: "tech", 
    members: 1234, 
    logo: "TC", 
    description: "Líder em soluções de IA e Cloud Computing",
    badge: "Destaque do Mês",
    growth: "+45%",
    featured: true
  },
  { 
    id: 2, 
    name: "Marketing Pro Elite", 
    category: "marketing", 
    members: 987, 
    logo: "MP", 
    description: "Agência premiada de Marketing Digital",
    badge: "Top Performer",
    growth: "+38%",
    featured: true
  },
  { 
    id: 3, 
    name: "Design Studio Premium", 
    category: "design", 
    members: 856, 
    logo: "DS", 
    description: "Estúdio de design vencedor de prêmios internacionais",
    badge: "Mais Criativa",
    growth: "+52%",
    featured: true
  },
  { 
    id: 4, 
    name: "Finance Masters", 
    category: "finance", 
    members: 1456, 
    logo: "FM", 
    description: "Consultoria financeira de alto nível",
    badge: "Mais Confiável",
    growth: "+41%",
    featured: true
  },
]

export default function MightyNetworksClone() {
  const [activeTab, setActiveTab] = useState("feed")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [sortBy, setSortBy] = useState("popular")
  const [mounted, setMounted] = useState(false)

  // Previne hydration error
  useEffect(() => {
    setMounted(true)
  }, [])

  // Simulação de dados - 2000 empresas
  const totalCompanies = 2000
  const activeMembers = 15847
  const totalPosts = 8934

  // Empresas por categoria
  const companiesByCategory = {
    tech: [
      { id: 1, name: "TechCorp Solutions", category: "tech", members: 234, logo: "TC", description: "Soluções em IA e Cloud" },
      { id: 2, name: "DevHub Pro", category: "tech", members: 189, logo: "DH", description: "Desenvolvimento de Software" },
      { id: 3, name: "CloudMasters", category: "tech", members: 312, logo: "CM", description: "Infraestrutura Cloud" },
      { id: 4, name: "DataScience Labs", category: "tech", members: 276, logo: "DS", description: "Análise de Dados" },
    ],
    marketing: [
      { id: 5, name: "Marketing Pro", category: "marketing", members: 198, logo: "MP", description: "Marketing Digital" },
      { id: 6, name: "Social Media Experts", category: "marketing", members: 167, logo: "SM", description: "Gestão de Redes Sociais" },
      { id: 7, name: "Growth Hackers", category: "marketing", members: 245, logo: "GH", description: "Growth Marketing" },
      { id: 8, name: "Content Kings", category: "marketing", members: 203, logo: "CK", description: "Marketing de Conteúdo" },
    ],
    design: [
      { id: 9, name: "Design Studio", category: "design", members: 156, logo: "DS", description: "Design Gráfico e UX" },
      { id: 10, name: "Creative Minds", category: "design", members: 189, logo: "CM", description: "Branding e Identidade" },
      { id: 11, name: "UI/UX Masters", category: "design", members: 223, logo: "UM", description: "Design de Interfaces" },
      { id: 12, name: "Motion Graphics Pro", category: "design", members: 134, logo: "MG", description: "Animação e Motion" },
    ],
    finance: [
      { id: 13, name: "Finance Plus", category: "finance", members: 298, logo: "FP", description: "Consultoria Financeira" },
      { id: 14, name: "InvestSmart", category: "finance", members: 267, logo: "IS", description: "Investimentos" },
      { id: 15, name: "Crypto Advisors", category: "finance", members: 312, logo: "CA", description: "Criptomoedas" },
      { id: 16, name: "Tax Solutions", category: "finance", members: 189, logo: "TS", description: "Contabilidade" },
    ],
    ecommerce: [
      { id: 17, name: "ShopMasters", category: "ecommerce", members: 234, logo: "SM", description: "E-commerce B2C" },
      { id: 18, name: "Marketplace Pro", category: "ecommerce", members: 198, logo: "MP", description: "Marketplaces" },
      { id: 19, name: "Dropship Kings", category: "ecommerce", members: 167, logo: "DK", description: "Dropshipping" },
      { id: 20, name: "Retail Tech", category: "ecommerce", members: 245, logo: "RT", description: "Varejo Digital" },
    ],
  }

  const allCompanies = Object.values(companiesByCategory).flat()
  const filteredCompanies = selectedCategory === "all" 
    ? allCompanies 
    : companiesByCategory[selectedCategory as keyof typeof companiesByCategory] || []

  const recentPosts = [
    { id: 1, author: "João Silva", company: "TechCorp", category: "tech", content: "Acabamos de lançar nossa nova plataforma de IA!", time: "2h atrás", likes: 45, comments: 12 },
    { id: 2, author: "Maria Santos", company: "Marketing Pro", category: "marketing", content: "Dicas essenciais para aumentar seu ROI em 2024", time: "4h atrás", likes: 78, comments: 23 },
    { id: 3, author: "Pedro Costa", company: "Design Studio", category: "design", content: "Novo projeto de branding concluído com sucesso!", time: "6h atrás", likes: 92, comments: 18 },
  ]

  const upcomingEvents = [
    { id: 1, title: "Webinar: Tendências de IA", date: "15 Jan", attendees: 234, category: "tech" },
    { id: 2, title: "Networking Empresarial", date: "18 Jan", attendees: 456, category: "all" },
    { id: 3, title: "Workshop de Marketing Digital", date: "22 Jan", attendees: 189, category: "marketing" },
  ]

  const getCategoryIcon = (categoryId: string) => {
    const category = businessCategories.find(c => c.id === categoryId)
    return category ? category.icon : Building2
  }

  const getCategoryColor = (categoryId: string) => {
    const category = businessCategories.find(c => c.id === categoryId)
    return category ? category.color : "from-gray-500 to-gray-600"
  }

  // Previne renderização até montar no cliente
  if (!mounted) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  MightyBiz
                </span>
              </div>
              
              <nav className="hidden md:flex items-center gap-6">
                <Button variant="ghost" className="text-gray-700 hover:text-blue-600">
                  <Users className="w-4 h-4 mr-2" />
                  Comunidades
                </Button>
                <Button variant="ghost" className="text-gray-700 hover:text-blue-600">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Mensagens
                </Button>
                <Button variant="ghost" className="text-gray-700 hover:text-blue-600">
                  <Calendar className="w-4 h-4 mr-2" />
                  Eventos
                </Button>
              </nav>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden md:block relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  type="search"
                  placeholder="Buscar empresas, pessoas..."
                  className="pl-10 w-64 bg-gray-50 border-gray-200"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </Button>
              
              <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white">
                <Plus className="w-4 h-4 mr-2" />
                Criar Post
              </Button>
              
              <Avatar className="cursor-pointer ring-2 ring-blue-100">
                <AvatarImage src="" />
                <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-500 text-white">
                  AD
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Sidebar Esquerda */}
          <aside className="lg:col-span-3 space-y-6">
            {/* Stats Card */}
            <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-600 to-indigo-600 text-white">
              <CardHeader>
                <CardTitle className="text-white">Estatísticas da Rede</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-5 h-5" />
                    <span className="text-sm">Empresas</span>
                  </div>
                  <span className="text-2xl font-bold">{totalCompanies}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    <span className="text-sm">Membros</span>
                  </div>
                  <span className="text-2xl font-bold">{activeMembers}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5" />
                    <span className="text-sm">Posts</span>
                  </div>
                  <span className="text-2xl font-bold">{totalPosts}</span>
                </div>
              </CardContent>
            </Card>

            {/* Categorias de Negócios */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Briefcase className="w-5 h-5 text-blue-600" />
                  Áreas de Negócio
                </CardTitle>
                <CardDescription>Segmente por categoria</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-96">
                  <div className="space-y-2">
                    {businessCategories.map((category) => {
                      const Icon = category.icon
                      return (
                        <button
                          key={category.id}
                          onClick={() => setSelectedCategory(category.id)}
                          className={`w-full flex items-center justify-between p-3 rounded-lg transition-all ${
                            selectedCategory === category.id
                              ? `bg-gradient-to-r ${category.color} text-white shadow-md`
                              : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <Icon className="w-5 h-5" />
                            <span className="font-medium text-sm">{category.name}</span>
                          </div>
                          <Badge 
                            variant={selectedCategory === category.id ? "secondary" : "outline"}
                            className={selectedCategory === category.id ? "bg-white/20 text-white border-white/30" : ""}
                          >
                            {category.count}
                          </Badge>
                        </button>
                      )
                    })}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </aside>

          {/* Conteúdo Principal */}
          <main className="lg:col-span-6 space-y-6">
            {/* Área de Destaque - Hero Section */}
            <Card className="border-0 shadow-2xl overflow-hidden bg-gradient-to-br from-amber-500 via-orange-500 to-pink-600 text-white">
              <CardContent className="p-0">
                <div className="relative p-8 md:p-12">
                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute inset-0" style={{
                      backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                      backgroundSize: '40px 40px'
                    }}></div>
                  </div>

                  {/* Content */}
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-4">
                      <Sparkles className="w-6 h-6 animate-pulse" />
                      <Badge className="bg-white/20 text-white border-white/30 backdrop-blur-sm">
                        Empresas em Destaque
                      </Badge>
                    </div>
                    
                    <h2 className="text-3xl md:text-4xl font-bold mb-3">
                      Conheça as Empresas que Estão Transformando o Mercado
                    </h2>
                    <p className="text-white/90 text-lg mb-6 max-w-2xl">
                      Descubra as organizações mais inovadoras e de maior crescimento da nossa comunidade
                    </p>

                    {/* Featured Companies Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                      {featuredCompanies.map((company, index) => {
                        const CategoryIcon = getCategoryIcon(company.category)
                        const categoryColor = getCategoryColor(company.category)
                        
                        return (
                          <div
                            key={company.id}
                            className="group relative bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer"
                          >
                            {/* Badge de Posição */}
                            <div className="absolute -top-3 -right-3 w-10 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                              {index === 0 && <Crown className="w-5 h-5 text-white" />}
                              {index === 1 && <Trophy className="w-5 h-5 text-white" />}
                              {index === 2 && <Star className="w-5 h-5 text-white" />}
                              {index === 3 && <Award className="w-5 h-5 text-white" />}
                            </div>

                            <div className="flex items-start gap-4 mb-4">
                              <Avatar className="w-16 h-16 ring-4 ring-white/30 group-hover:ring-white/50 transition-all">
                                <AvatarFallback className={`bg-gradient-to-br ${categoryColor} text-white font-bold text-xl`}>
                                  {company.logo}
                                </AvatarFallback>
                              </Avatar>
                              
                              <div className="flex-1 min-w-0">
                                <h3 className="font-bold text-lg text-white mb-1 truncate">
                                  {company.name}
                                </h3>
                                <Badge className="bg-white/20 text-white border-white/30 text-xs mb-2">
                                  <CategoryIcon className="w-3 h-3 mr-1" />
                                  {businessCategories.find(c => c.id === company.category)?.name}
                                </Badge>
                                <p className="text-white/80 text-sm line-clamp-2">
                                  {company.description}
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center justify-between pt-4 border-t border-white/20">
                              <div className="flex items-center gap-4">
                                <div className="flex items-center gap-1">
                                  <Users className="w-4 h-4 text-white/80" />
                                  <span className="text-sm font-semibold">{company.members}</span>
                                </div>
                                <div className="flex items-center gap-1">
                                  <TrendingUp className="w-4 h-4 text-green-300" />
                                  <span className="text-sm font-semibold text-green-300">{company.growth}</span>
                                </div>
                              </div>
                              <Button 
                                size="sm" 
                                className="bg-white text-orange-600 hover:bg-white/90 font-semibold"
                              >
                                Seguir
                              </Button>
                            </div>

                            {/* Badge de Destaque */}
                            <div className="absolute bottom-3 left-3">
                              <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white border-0 shadow-lg">
                                {company.badge}
                              </Badge>
                            </div>
                          </div>
                        )
                      })}
                    </div>

                    {/* CTA Button */}
                    <div className="mt-8 flex justify-center">
                      <Button 
                        size="lg"
                        className="bg-white text-orange-600 hover:bg-white/90 font-bold shadow-xl hover:shadow-2xl transition-all"
                      >
                        Ver Todas as Empresas em Destaque
                        <ChevronDown className="w-5 h-5 ml-2" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-white shadow-md rounded-xl p-1">
                <TabsTrigger value="feed" className="rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-indigo-600 data-[state=active]:text-white">
                  Feed
                </TabsTrigger>
                <TabsTrigger value="companies" className="rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-indigo-600 data-[state=active]:text-white">
                  Empresas
                </TabsTrigger>
                <TabsTrigger value="analytics" className="rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-indigo-600 data-[state=active]:text-white">
                  Analytics
                </TabsTrigger>
              </TabsList>

              <TabsContent value="feed" className="space-y-4 mt-6">
                {/* Create Post Card */}
                <Card className="border-0 shadow-lg">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback className="bg-gradient-to-br from-blue-500 to-indigo-500 text-white">
                          AD
                        </AvatarFallback>
                      </Avatar>
                      <Input
                        placeholder="Compartilhe uma atualização com a comunidade..."
                        className="flex-1 bg-gray-50 border-gray-200"
                      />
                      <Button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                        Publicar
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Posts Feed */}
                {recentPosts.map((post) => {
                  const CategoryIcon = getCategoryIcon(post.category)
                  return (
                    <Card key={post.id} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                      <CardHeader>
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                              {post.author.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-900">{post.author}</h4>
                            <div className="flex items-center gap-2">
                              <p className="text-sm text-gray-600">{post.company}</p>
                              <Badge variant="outline" className="text-xs">
                                <CategoryIcon className="w-3 h-3 mr-1" />
                                {businessCategories.find(c => c.id === post.category)?.name}
                              </Badge>
                              <span className="text-sm text-gray-500">• {post.time}</span>
                            </div>
                          </div>
                          <Button variant="ghost" size="icon">
                            <Settings className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-700 mb-4">{post.content}</p>
                        <div className="flex items-center gap-6 pt-4 border-t border-gray-100">
                          <Button variant="ghost" size="sm" className="text-gray-600 hover:text-blue-600">
                            👍 {post.likes} Curtidas
                          </Button>
                          <Button variant="ghost" size="sm" className="text-gray-600 hover:text-blue-600">
                            💬 {post.comments} Comentários
                          </Button>
                          <Button variant="ghost" size="sm" className="text-gray-600 hover:text-blue-600">
                            🔗 Compartilhar
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </TabsContent>

              <TabsContent value="companies" className="space-y-4 mt-6">
                {/* Filtros e Ordenação */}
                <Card className="border-0 shadow-lg">
                  <CardContent className="pt-6">
                    <div className="flex flex-col sm:flex-row gap-4">
                      <div className="flex-1">
                        <div className="relative">
                          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                          <Input
                            placeholder="Buscar empresas..."
                            className="pl-10 bg-gray-50"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                          />
                        </div>
                      </div>
                      <Select value={sortBy} onValueChange={setSortBy}>
                        <SelectTrigger className="w-full sm:w-48">
                          <SelectValue placeholder="Ordenar por" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="popular">Mais Populares</SelectItem>
                          <SelectItem value="recent">Mais Recentes</SelectItem>
                          <SelectItem value="members">Mais Membros</SelectItem>
                          <SelectItem value="active">Mais Ativas</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </CardContent>
                </Card>

                {/* Lista de Empresas Filtradas */}
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>
                          {selectedCategory === "all" ? "Todas as Empresas" : businessCategories.find(c => c.id === selectedCategory)?.name}
                        </CardTitle>
                        <CardDescription>
                          {filteredCompanies.length} empresas encontradas
                        </CardDescription>
                      </div>
                      {selectedCategory !== "all" && (
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setSelectedCategory("all")}
                        >
                          Limpar Filtro
                        </Button>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="h-[600px] pr-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {filteredCompanies.map((company) => {
                          const CategoryIcon = getCategoryIcon(company.category)
                          const categoryColor = getCategoryColor(company.category)
                          return (
                            <div
                              key={company.id}
                              className="p-4 rounded-xl bg-gradient-to-br from-white to-blue-50 border border-blue-100 hover:shadow-lg transition-all cursor-pointer group"
                            >
                              <div className="flex items-start gap-3 mb-3">
                                <Avatar className="w-14 h-14 ring-2 ring-blue-100 group-hover:ring-blue-300 transition-all">
                                  <AvatarFallback className={`bg-gradient-to-br ${categoryColor} text-white font-bold text-lg`}>
                                    {company.logo}
                                  </AvatarFallback>
                                </Avatar>
                                <div className="flex-1 min-w-0">
                                  <h4 className="font-semibold text-gray-900 mb-1 truncate">{company.name}</h4>
                                  <p className="text-xs text-gray-600 mb-2 line-clamp-2">{company.description}</p>
                                  <Badge variant="outline" className="text-xs">
                                    <CategoryIcon className="w-3 h-3 mr-1" />
                                    {businessCategories.find(c => c.id === company.category)?.name}
                                  </Badge>
                                </div>
                              </div>
                              <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                                <span className="text-sm text-gray-600 flex items-center gap-1">
                                  <Users className="w-4 h-4" />
                                  {company.members} membros
                                </span>
                                <Button size="sm" className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700">
                                  Seguir
                                </Button>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </ScrollArea>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="analytics" className="space-y-4 mt-6">
                {/* Analytics por Categoria */}
                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle>Distribuição por Categoria</CardTitle>
                    <CardDescription>Empresas ativas por área de negócio</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {businessCategories.slice(1, 7).map((category) => {
                        const Icon = category.icon
                        const percentage = Math.round((category.count / totalCompanies) * 100)
                        return (
                          <div key={category.id}>
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <Icon className="w-4 h-4 text-gray-600" />
                                <span className="text-sm font-medium">{category.name}</span>
                              </div>
                              <div className="flex items-center gap-3">
                                <span className="text-sm text-gray-600">{category.count} empresas</span>
                                <span className="text-sm font-semibold text-blue-600">{percentage}%</span>
                              </div>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className={`bg-gradient-to-r ${category.color} h-2 rounded-full transition-all`}
                                style={{ width: `${percentage}%` }}
                              ></div>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-emerald-50">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-green-700">
                        <TrendingUp className="w-5 h-5" />
                        Crescimento
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-green-700 mb-2">+23%</div>
                      <p className="text-sm text-green-600">Novos membros este mês</p>
                    </CardContent>
                  </Card>

                  <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50 to-pink-50">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-purple-700">
                        <Award className="w-5 h-5" />
                        Engajamento
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-purple-700 mb-2">89%</div>
                      <p className="text-sm text-purple-600">Taxa de atividade semanal</p>
                    </CardContent>
                  </Card>
                </div>

                <Card className="border-0 shadow-lg">
                  <CardHeader>
                    <CardTitle>Métricas da Comunidade</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm font-medium">Posts por dia</span>
                          <span className="text-sm text-gray-600">156 média</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 h-2 rounded-full" style={{ width: '78%' }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm font-medium">Interações</span>
                          <span className="text-sm text-gray-600">2.4k média</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm font-medium">Eventos realizados</span>
                          <span className="text-sm text-gray-600">34 este mês</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </main>

          {/* Sidebar Direita */}
          <aside className="lg:col-span-3 space-y-6">
            {/* Próximos Eventos */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Calendar className="w-5 h-5 text-indigo-600" />
                  Próximos Eventos
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-64">
                  <div className="space-y-3">
                    {upcomingEvents.map((event) => {
                      const CategoryIcon = getCategoryIcon(event.category)
                      return (
                        <div key={event.id} className="p-3 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 transition-colors cursor-pointer">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <h4 className="font-semibold text-sm text-gray-900">{event.title}</h4>
                              <p className="text-xs text-gray-600 mt-1">{event.date}</p>
                            </div>
                            <Badge variant="secondary" className="text-xs">
                              {event.attendees}
                            </Badge>
                          </div>
                          {event.category !== "all" && (
                            <Badge variant="outline" className="text-xs">
                              <CategoryIcon className="w-3 h-3 mr-1" />
                              {businessCategories.find(c => c.id === event.category)?.name}
                            </Badge>
                          )}
                        </div>
                      )
                    })}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            {/* Empresas Sugeridas por Categoria */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg">Empresas Sugeridas</CardTitle>
                <CardDescription>
                  {selectedCategory === "all" 
                    ? "Baseado nos seus interesses" 
                    : `Empresas de ${businessCategories.find(c => c.id === selectedCategory)?.name}`
                  }
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-80">
                  <div className="space-y-3">
                    {filteredCompanies.slice(0, 8).map((company) => {
                      const CategoryIcon = getCategoryIcon(company.category)
                      const categoryColor = getCategoryColor(company.category)
                      return (
                        <div key={company.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                          <Avatar className="w-10 h-10">
                            <AvatarFallback className={`bg-gradient-to-br ${categoryColor} text-white text-xs font-bold`}>
                              {company.logo}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1 min-w-0">
                            <h5 className="font-semibold text-sm text-gray-900 truncate">
                              {company.name}
                            </h5>
                            <div className="flex items-center gap-1">
                              <CategoryIcon className="w-3 h-3 text-gray-500" />
                              <p className="text-xs text-gray-600 truncate">
                                {company.members} membros
                              </p>
                            </div>
                          </div>
                          <Button size="sm" variant="outline" className="text-xs">
                            Seguir
                          </Button>
                        </div>
                      )
                    })}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            {/* Trending Topics */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-lg">Trending Topics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {['#InteligênciaArtificial', '#Inovação2024', '#Sustentabilidade', '#TransformaçãoDigital', '#Empreendedorismo'].map((tag, i) => (
                    <div key={i} className="flex items-center justify-between p-2 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-colors cursor-pointer">
                      <span className="text-sm font-medium text-blue-600">{tag}</span>
                      <Badge variant="secondary" className="text-xs">
                        {Math.floor(Math.random() * 500) + 100}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </div>
  )
}
