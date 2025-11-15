"use client"

import { useState, useEffect } from "react"
import { Settings, Globe, Palette, Users, BarChart3, Shield, Database, Mail, Bell, Lock, Eye, EyeOff, Save, Upload, Download, RefreshCw, CheckCircle, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function AdminWhiteLabelPage() {
  const [mounted, setMounted] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle")
  
  // White Label Settings State
  const [settings, setSettings] = useState({
    // Branding
    platformName: "MightyBiz",
    platformTagline: "Conectando Empresas e Oportunidades",
    logoUrl: "",
    faviconUrl: "",
    
    // Colors
    primaryColor: "#2563eb",
    secondaryColor: "#4f46e5",
    accentColor: "#f59e0b",
    
    // Domain
    customDomain: "",
    enableCustomDomain: false,
    
    // Features
    enableCommunities: true,
    enableEvents: true,
    enableMessaging: true,
    enableAnalytics: true,
    enableWhiteLabel: true,
    
    // Email
    emailFromName: "MightyBiz",
    emailFromAddress: "noreply@mightybiz.com",
    smtpHost: "",
    smtpPort: "587",
    smtpUser: "",
    smtpPassword: "",
    
    // Notifications
    enableEmailNotifications: true,
    enablePushNotifications: true,
    enableSmsNotifications: false,
    
    // Privacy
    termsUrl: "",
    privacyUrl: "",
    cookiePolicyUrl: "",
  })

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleSave = () => {
    setSaveStatus("saving")
    // Simula salvamento
    setTimeout(() => {
      setSaveStatus("saved")
      setTimeout(() => setSaveStatus("idle"), 2000)
    }, 1500)
  }

  const handleColorChange = (key: string, value: string) => {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  if (!mounted) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-gray-200 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-orange-600 flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
                  Painel do Administrador
                </h1>
                <p className="text-sm text-gray-600">Configurações White Label e Gerenciamento</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">
                <Shield className="w-3 h-3 mr-1" />
                Admin
              </Badge>
              <Avatar className="cursor-pointer ring-2 ring-red-100">
                <AvatarFallback className="bg-gradient-to-br from-red-500 to-orange-500 text-white">
                  AD
                </AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Save Status Banner */}
          {saveStatus !== "idle" && (
            <div className={`mb-6 p-4 rounded-xl border-2 flex items-center gap-3 ${
              saveStatus === "saving" ? "bg-blue-50 border-blue-200" :
              saveStatus === "saved" ? "bg-green-50 border-green-200" :
              "bg-red-50 border-red-200"
            }`}>
              {saveStatus === "saving" && <RefreshCw className="w-5 h-5 text-blue-600 animate-spin" />}
              {saveStatus === "saved" && <CheckCircle className="w-5 h-5 text-green-600" />}
              {saveStatus === "error" && <AlertCircle className="w-5 h-5 text-red-600" />}
              <span className={`font-semibold ${
                saveStatus === "saving" ? "text-blue-700" :
                saveStatus === "saved" ? "text-green-700" :
                "text-red-700"
              }`}>
                {saveStatus === "saving" && "Salvando configurações..."}
                {saveStatus === "saved" && "Configurações salvas com sucesso!"}
                {saveStatus === "error" && "Erro ao salvar configurações"}
              </span>
            </div>
          )}

          <Tabs defaultValue="branding" className="w-full">
            <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6 bg-white shadow-md rounded-xl p-1 mb-6">
              <TabsTrigger value="branding" className="rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-red-600 data-[state=active]:to-orange-600 data-[state=active]:text-white">
                <Palette className="w-4 h-4 mr-2" />
                Marca
              </TabsTrigger>
              <TabsTrigger value="domain" className="rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-red-600 data-[state=active]:to-orange-600 data-[state=active]:text-white">
                <Globe className="w-4 h-4 mr-2" />
                Domínio
              </TabsTrigger>
              <TabsTrigger value="features" className="rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-red-600 data-[state=active]:to-orange-600 data-[state=active]:text-white">
                <Settings className="w-4 h-4 mr-2" />
                Recursos
              </TabsTrigger>
              <TabsTrigger value="email" className="rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-red-600 data-[state=active]:to-orange-600 data-[state=active]:text-white">
                <Mail className="w-4 h-4 mr-2" />
                Email
              </TabsTrigger>
              <TabsTrigger value="notifications" className="rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-red-600 data-[state=active]:to-orange-600 data-[state=active]:text-white">
                <Bell className="w-4 h-4 mr-2" />
                Notificações
              </TabsTrigger>
              <TabsTrigger value="analytics" className="rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-red-600 data-[state=active]:to-orange-600 data-[state=active]:text-white">
                <BarChart3 className="w-4 h-4 mr-2" />
                Analytics
              </TabsTrigger>
            </TabsList>

            {/* Branding Tab */}
            <TabsContent value="branding" className="space-y-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Palette className="w-5 h-5 text-red-600" />
                    Identidade Visual
                  </CardTitle>
                  <CardDescription>
                    Personalize a aparência da sua plataforma
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Platform Name */}
                  <div className="space-y-2">
                    <Label htmlFor="platformName">Nome da Plataforma</Label>
                    <Input
                      id="platformName"
                      value={settings.platformName}
                      onChange={(e) => setSettings(prev => ({ ...prev, platformName: e.target.value }))}
                      placeholder="Ex: MightyBiz"
                    />
                  </div>

                  {/* Tagline */}
                  <div className="space-y-2">
                    <Label htmlFor="tagline">Slogan</Label>
                    <Input
                      id="tagline"
                      value={settings.platformTagline}
                      onChange={(e) => setSettings(prev => ({ ...prev, platformTagline: e.target.value }))}
                      placeholder="Ex: Conectando Empresas e Oportunidades"
                    />
                  </div>

                  <Separator />

                  {/* Logo Upload */}
                  <div className="space-y-2">
                    <Label>Logo da Plataforma</Label>
                    <div className="flex items-center gap-4">
                      <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-red-600 to-orange-600 flex items-center justify-center">
                        <span className="text-white font-bold text-2xl">MB</span>
                      </div>
                      <div className="flex-1 space-y-2">
                        <Input
                          type="file"
                          accept="image/*"
                          className="cursor-pointer"
                        />
                        <p className="text-xs text-gray-500">
                          Recomendado: PNG ou SVG, 512x512px, fundo transparente
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Favicon Upload */}
                  <div className="space-y-2">
                    <Label>Favicon</Label>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-red-600 to-orange-600 flex items-center justify-center">
                        <span className="text-white font-bold text-sm">M</span>
                      </div>
                      <div className="flex-1 space-y-2">
                        <Input
                          type="file"
                          accept="image/*"
                          className="cursor-pointer"
                        />
                        <p className="text-xs text-gray-500">
                          Recomendado: ICO ou PNG, 32x32px
                        </p>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Color Scheme */}
                  <div className="space-y-4">
                    <Label>Esquema de Cores</Label>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="primaryColor" className="text-sm">Cor Primária</Label>
                        <div className="flex gap-2">
                          <Input
                            id="primaryColor"
                            type="color"
                            value={settings.primaryColor}
                            onChange={(e) => handleColorChange("primaryColor", e.target.value)}
                            className="w-16 h-10 cursor-pointer"
                          />
                          <Input
                            value={settings.primaryColor}
                            onChange={(e) => handleColorChange("primaryColor", e.target.value)}
                            placeholder="#2563eb"
                            className="flex-1"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="secondaryColor" className="text-sm">Cor Secundária</Label>
                        <div className="flex gap-2">
                          <Input
                            id="secondaryColor"
                            type="color"
                            value={settings.secondaryColor}
                            onChange={(e) => handleColorChange("secondaryColor", e.target.value)}
                            className="w-16 h-10 cursor-pointer"
                          />
                          <Input
                            value={settings.secondaryColor}
                            onChange={(e) => handleColorChange("secondaryColor", e.target.value)}
                            placeholder="#4f46e5"
                            className="flex-1"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="accentColor" className="text-sm">Cor de Destaque</Label>
                        <div className="flex gap-2">
                          <Input
                            id="accentColor"
                            type="color"
                            value={settings.accentColor}
                            onChange={(e) => handleColorChange("accentColor", e.target.value)}
                            className="w-16 h-10 cursor-pointer"
                          />
                          <Input
                            value={settings.accentColor}
                            onChange={(e) => handleColorChange("accentColor", e.target.value)}
                            placeholder="#f59e0b"
                            className="flex-1"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Color Preview */}
                    <div className="p-6 rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 border-2 border-gray-200">
                      <p className="text-sm font-medium text-gray-700 mb-3">Preview das Cores:</p>
                      <div className="flex gap-3">
                        <div 
                          className="w-20 h-20 rounded-xl shadow-lg"
                          style={{ backgroundColor: settings.primaryColor }}
                        ></div>
                        <div 
                          className="w-20 h-20 rounded-xl shadow-lg"
                          style={{ backgroundColor: settings.secondaryColor }}
                        ></div>
                        <div 
                          className="w-20 h-20 rounded-xl shadow-lg"
                          style={{ backgroundColor: settings.accentColor }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Domain Tab */}
            <TabsContent value="domain" className="space-y-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="w-5 h-5 text-red-600" />
                    Domínio Personalizado
                  </CardTitle>
                  <CardDescription>
                    Configure seu domínio próprio para a plataforma
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between p-4 rounded-xl bg-blue-50 border-2 border-blue-200">
                    <div className="flex items-center gap-3">
                      <Globe className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="font-semibold text-blue-900">Habilitar Domínio Personalizado</p>
                        <p className="text-sm text-blue-700">Use seu próprio domínio (ex: app.suaempresa.com)</p>
                      </div>
                    </div>
                    <Switch
                      checked={settings.enableCustomDomain}
                      onCheckedChange={(checked) => setSettings(prev => ({ ...prev, enableCustomDomain: checked }))}
                    />
                  </div>

                  {settings.enableCustomDomain && (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="customDomain">Seu Domínio</Label>
                        <Input
                          id="customDomain"
                          value={settings.customDomain}
                          onChange={(e) => setSettings(prev => ({ ...prev, customDomain: e.target.value }))}
                          placeholder="app.suaempresa.com"
                        />
                        <p className="text-xs text-gray-500">
                          Digite apenas o domínio, sem http:// ou https://
                        </p>
                      </div>

                      <Separator />

                      <div className="space-y-4">
                        <Label>Configuração DNS</Label>
                        <div className="p-4 rounded-xl bg-gray-50 border-2 border-gray-200 space-y-3">
                          <p className="text-sm font-medium text-gray-700">
                            Adicione os seguintes registros DNS no seu provedor:
                          </p>
                          
                          <div className="space-y-2">
                            <div className="p-3 bg-white rounded-lg border border-gray-200">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs font-semibold text-gray-600">Tipo</span>
                                <span className="text-xs font-mono bg-gray-100 px-2 py-1 rounded">CNAME</span>
                              </div>
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs font-semibold text-gray-600">Nome</span>
                                <span className="text-xs font-mono bg-gray-100 px-2 py-1 rounded">app</span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-semibold text-gray-600">Valor</span>
                                <span className="text-xs font-mono bg-gray-100 px-2 py-1 rounded">mightybiz.app</span>
                              </div>
                            </div>
                          </div>

                          <Button variant="outline" size="sm" className="w-full">
                            <Download className="w-4 h-4 mr-2" />
                            Baixar Instruções Completas
                          </Button>
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-green-50 border-2 border-green-200">
                        <div className="flex items-start gap-3">
                          <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                          <div>
                            <p className="font-semibold text-green-900">Status: Verificado</p>
                            <p className="text-sm text-green-700">Seu domínio está configurado corretamente</p>
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Features Tab */}
            <TabsContent value="features" className="space-y-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Settings className="w-5 h-5 text-red-600" />
                    Recursos da Plataforma
                  </CardTitle>
                  <CardDescription>
                    Ative ou desative funcionalidades
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { key: "enableCommunities", label: "Comunidades", description: "Permite criação de comunidades empresariais", icon: Users },
                    { key: "enableEvents", label: "Eventos", description: "Sistema de eventos e webinars", icon: Settings },
                    { key: "enableMessaging", label: "Mensagens", description: "Chat e mensagens diretas", icon: Mail },
                    { key: "enableAnalytics", label: "Analytics", description: "Dashboards e relatórios", icon: BarChart3 },
                    { key: "enableWhiteLabel", label: "White Label", description: "Personalização completa da marca", icon: Palette },
                  ].map((feature) => {
                    const Icon = feature.icon
                    return (
                      <div key={feature.key} className="flex items-center justify-between p-4 rounded-xl bg-gray-50 border-2 border-gray-200 hover:border-red-200 transition-colors">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-red-600 to-orange-600 flex items-center justify-center">
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">{feature.label}</p>
                            <p className="text-sm text-gray-600">{feature.description}</p>
                          </div>
                        </div>
                        <Switch
                          checked={settings[feature.key as keyof typeof settings] as boolean}
                          onCheckedChange={(checked) => setSettings(prev => ({ ...prev, [feature.key]: checked }))}
                        />
                      </div>
                    )
                  })}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Email Tab */}
            <TabsContent value="email" className="space-y-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Mail className="w-5 h-5 text-red-600" />
                    Configurações de Email
                  </CardTitle>
                  <CardDescription>
                    Configure o servidor SMTP para envio de emails
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="emailFromName">Nome do Remetente</Label>
                      <Input
                        id="emailFromName"
                        value={settings.emailFromName}
                        onChange={(e) => setSettings(prev => ({ ...prev, emailFromName: e.target.value }))}
                        placeholder="MightyBiz"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="emailFromAddress">Email do Remetente</Label>
                      <Input
                        id="emailFromAddress"
                        type="email"
                        value={settings.emailFromAddress}
                        onChange={(e) => setSettings(prev => ({ ...prev, emailFromAddress: e.target.value }))}
                        placeholder="noreply@mightybiz.com"
                      />
                    </div>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <Label>Servidor SMTP</Label>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="smtpHost">Host SMTP</Label>
                        <Input
                          id="smtpHost"
                          value={settings.smtpHost}
                          onChange={(e) => setSettings(prev => ({ ...prev, smtpHost: e.target.value }))}
                          placeholder="smtp.gmail.com"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="smtpPort">Porta</Label>
                        <Input
                          id="smtpPort"
                          value={settings.smtpPort}
                          onChange={(e) => setSettings(prev => ({ ...prev, smtpPort: e.target.value }))}
                          placeholder="587"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="smtpUser">Usuário SMTP</Label>
                        <Input
                          id="smtpUser"
                          value={settings.smtpUser}
                          onChange={(e) => setSettings(prev => ({ ...prev, smtpUser: e.target.value }))}
                          placeholder="seu-email@gmail.com"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="smtpPassword">Senha SMTP</Label>
                        <div className="relative">
                          <Input
                            id="smtpPassword"
                            type={showPassword ? "text" : "password"}
                            value={settings.smtpPassword}
                            onChange={(e) => setSettings(prev => ({ ...prev, smtpPassword: e.target.value }))}
                            placeholder="••••••••"
                            className="pr-10"
                          />
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="absolute right-0 top-0 h-full"
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Button variant="outline" className="w-full">
                    <Mail className="w-4 h-4 mr-2" />
                    Testar Configuração de Email
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Notifications Tab */}
            <TabsContent value="notifications" className="space-y-6">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bell className="w-5 h-5 text-red-600" />
                    Notificações
                  </CardTitle>
                  <CardDescription>
                    Configure os canais de notificação
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { key: "enableEmailNotifications", label: "Notificações por Email", description: "Enviar notificações via email" },
                    { key: "enablePushNotifications", label: "Notificações Push", description: "Notificações no navegador" },
                    { key: "enableSmsNotifications", label: "Notificações por SMS", description: "Enviar SMS para eventos importantes" },
                  ].map((notification) => (
                    <div key={notification.key} className="flex items-center justify-between p-4 rounded-xl bg-gray-50 border-2 border-gray-200">
                      <div>
                        <p className="font-semibold text-gray-900">{notification.label}</p>
                        <p className="text-sm text-gray-600">{notification.description}</p>
                      </div>
                      <Switch
                        checked={settings[notification.key as keyof typeof settings] as boolean}
                        onCheckedChange={(checked) => setSettings(prev => ({ ...prev, [notification.key]: checked }))}
                      />
                    </div>
                  ))}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Analytics Tab */}
            <TabsContent value="analytics" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-indigo-50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-blue-700">
                      <Users className="w-5 h-5" />
                      Usuários Ativos
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-4xl font-bold text-blue-700 mb-2">15847</div>
                    <p className="text-sm text-blue-600">+12% este mês</p>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-emerald-50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-green-700">
                      <Database className="w-5 h-5" />
                      Empresas Ativas
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-4xl font-bold text-green-700 mb-2">2000</div>
                    <p className="text-sm text-green-600">+8% este mês</p>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-50 to-pink-50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-purple-700">
                      <BarChart3 className="w-5 h-5" />
                      Engajamento
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-4xl font-bold text-purple-700 mb-2">89%</div>
                    <p className="text-sm text-purple-600">Taxa semanal</p>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Atividade da Plataforma</CardTitle>
                  <CardDescription>Últimos 30 dias</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium">Novos Usuários</span>
                        <span className="text-sm text-gray-600">1.234</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 h-2 rounded-full" style={{ width: '78%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium">Posts Criados</span>
                        <span className="text-sm text-gray-600">8.934</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full" style={{ width: '92%' }}></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium">Eventos Realizados</span>
                        <span className="text-sm text-gray-600">234</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full" style={{ width: '65%' }}></div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Save Button */}
          <div className="sticky bottom-6 mt-8">
            <Card className="border-0 shadow-2xl bg-white">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-900">Salvar Configurações</p>
                    <p className="text-sm text-gray-600">As alterações serão aplicadas imediatamente</p>
                  </div>
                  <Button 
                    size="lg"
                    onClick={handleSave}
                    disabled={saveStatus === "saving"}
                    className="bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white"
                  >
                    {saveStatus === "saving" ? (
                      <>
                        <RefreshCw className="w-5 h-5 mr-2 animate-spin" />
                        Salvando...
                      </>
                    ) : (
                      <>
                        <Save className="w-5 h-5 mr-2" />
                        Salvar Alterações
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
