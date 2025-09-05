import React, { useState, useEffect } from 'react';
import { Phone, MapPin, Clock, Star, CheckCircle, ArrowRight, Menu, X, Instagram, MessageCircle, Zap, Shield, Eye, Thermometer } from 'lucide-react';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Smooth scroll function
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
      setIsMenuOpen(false);
    }
  };

  
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'servicos', 'sobre', 'portfolio', 'contato'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    {
      title: "Películas Automotivas",
      description: "Proteção premium que transforma seu veículo em uma fortaleza de estilo",
      features: ["Proteção UV 99.9%", "Redução térmica 80%", "Privacidade total", "Resistência máxima"],
      icon: <Shield className="w-12 h-12" />,
      gradient: "from-blue-500/20 to-purple-500/20"
    },
    {
      title: "Películas Arquitetônicas", 
      description: "Revolucione o conforto do seu ambiente com tecnologia de ponta",
      features: ["Economia 60% energia", "Proteção total móveis", "Controle inteligente", "Design exclusivo"],
      icon: <Eye className="w-12 h-12" />,
      gradient: "from-purple-500/20 to-pink-500/20"
    }
  ];

  const portfolio = [
    { id: 1, title: "SUV Premium Black", description: "Película G5 + Ceramic Pro", image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=500&h=300&fit=crop" },
    { id: 2, title: "Sedan Executive", description: "Fumê G20 performance", image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=500&h=300&fit=crop" },
    { id: 3, title: "Pickup Titanium", description: "Película G30 resistente", image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=300&fit=crop" },
    { id: 4, title: "Glass House", description: "Arquitetônica premium", image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=500&h=300&fit=crop" },
    { id: 5, title: "Corporate HQ", description: "Proteção empresarial", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&h=300&fit=crop" },
    { id: 6, title: "Sport Coupe", description: "Película G10 racing", image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=500&h=300&fit=crop" }
  ];

  const features = [
    { icon: <Shield className="w-8 h-8" />, title: "Proteção Máxima", desc: "99.9% UV Block" },
    { icon: <Thermometer className="w-8 h-8" />, title: "Controle Térmico", desc: "80% Heat Reduction" },
    { icon: <Eye className="w-8 h-8" />, title: "Privacidade Total", desc: "Vision Control" },
    { icon: <Zap className="w-8 h-8" />, title: "Durabilidade", desc: "Lifetime Warranty" }
  ];

  return (
    <div className="min-h-screen bg-black text-white relative overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        {/* Dark gradient base */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-blue-900"></div>
        
        {/* Moving particles */}
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-blue-400 rounded-full opacity-20 animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${3 + Math.random() * 4}s`
              }}
            ></div>
          ))}
        </div>

        {/* Interactive light effect */}
        <div
          className="absolute w-96 h-96 bg-gradient-radial from-blue-500/10 to-transparent rounded-full blur-3xl transition-all duration-300 pointer-events-none"
          style={{
            left: mousePosition.x - 192,
            top: mousePosition.y - 192,
            transform: `translate3d(0, ${scrollY * 0.1}px, 0)`
          }}
        ></div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 transition-all duration-300">
        <div className="backdrop-blur-xl bg-black/20 border-b border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-20">
              <div className="flex items-center">
                <div className="relative">
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">
                    Maycon Fumê
                  </h1>
                  <div className="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-blue-500 to-purple-500"></div>
                </div>
                <span className="ml-4 px-3 py-1 text-sm bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-full backdrop-blur-sm">
                  13+ anos premium
                </span>
              </div>
              
              {/* Desktop Menu */}
              <div className="hidden md:block">
                <div className="flex items-center space-x-1">
                  {['home', 'servicos', 'sobre', 'portfolio', 'contato'].map((item) => (
                    <button
                      key={item}
                      onClick={() => scrollToSection(item)}
                      className={`px-6 py-3 rounded-xl text-sm font-medium transition-all duration-300 relative group ${
                        activeSection === item 
                          ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-white border border-blue-500/30' 
                          : 'text-gray-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {item.charAt(0).toUpperCase() + item.slice(1)}
                      <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile menu button */}
              <div className="md:hidden">
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="text-white hover:text-blue-400 p-2 rounded-lg bg-white/5 backdrop-blur-sm"
                >
                  {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden backdrop-blur-xl bg-black/40 border-t border-white/10">
              <div className="px-4 py-6 space-y-2">
                {['home', 'servicos', 'sobre', 'portfolio', 'contato'].map((item) => (
                  <button
                    key={item}
                    onClick={() => scrollToSection(item)}
                    className="block w-full text-left px-4 py-3 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-all"
                  >
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            {/* Main heading with stunning effects */}
            <div className="mb-8">
              <h1 className="text-6xl lg:text-8xl font-black mb-6 leading-tight">
                <span className="bg-gradient-to-r from-white via-blue-200 to-purple-300 bg-clip-text text-transparent">
                  PELÍCULAS
                </span>
                <br />
                <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-pulse">
                  PREMIUM
                </span>
              </h1>
              <div className="h-1 w-32 mx-auto bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full"></div>
            </div>

            <p className="text-xl lg:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Transforme seu veículo em uma <span className="text-blue-400 font-semibold">obra de arte</span> com nossas películas de 
              <span className="text-purple-400 font-semibold"> alta performance</span>
            </p>

            {/* Feature cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12 max-w-4xl mx-auto">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="group relative p-6 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-blue-500/50 transition-all duration-500 hover:scale-105"
                >
                  <div className="text-blue-400 mb-3 group-hover:text-purple-400 transition-colors duration-300">
                    {feature.icon}
                  </div>
                  <h3 className="text-sm font-bold text-white mb-1">{feature.title}</h3>
                  <p className="text-xs text-gray-400">{feature.desc}</p>
                  
                  {/* Hover effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button 
                onClick={() => window.open('https://wa.me/5599984650243', '_blank')}
                className="group relative px-8 py-4 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl font-bold text-lg hover:from-green-400 hover:to-emerald-500 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-green-500/25"
              >
                <div className="flex items-center">
                  <MessageCircle className="mr-3 group-hover:animate-bounce" size={24} />
                  Orçamento Instantâneo
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-green-400/20 to-emerald-400/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
              </button>
              
              <button 
                onClick={() => scrollToSection('portfolio')}
                className="group relative px-8 py-4 bg-gradient-to-r from-white/10 to-white/5 border border-white/20 rounded-2xl font-bold text-lg backdrop-blur-xl hover:bg-gradient-to-r hover:from-blue-500/20 hover:to-purple-500/20 hover:border-blue-500/50 transition-all duration-300 hover:scale-105"
              >
                <div className="flex items-center">
                  <ArrowRight className="mr-3 group-hover:translate-x-1 transition-transform duration-300" size={24} />
                  Ver Masterpieces
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Floating elements */}
        <div className="absolute top-1/4 left-10 w-2 h-2 bg-blue-400 rounded-full animate-ping"></div>
        <div className="absolute top-1/3 right-16 w-1 h-1 bg-purple-400 rounded-full animate-pulse"></div>
        <div className="absolute bottom-1/4 left-1/4 w-1.5 h-1.5 bg-pink-400 rounded-full animate-bounce"></div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="relative py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-5xl lg:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                SERVIÇOS
              </span>
              <span className="text-white"> EXCLUSIVOS</span>
            </h2>
            <div className="h-1 w-24 mx-auto bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-6"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Tecnologia de ponta que redefine os padrões de proteção e estilo
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group relative p-8 rounded-3xl backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-blue-500/50 transition-all duration-700 hover:scale-105"
              >
                {/* Background gradient effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700`}></div>
                
                <div className="relative z-10">
                  <div className="text-blue-400 mb-6 group-hover:text-purple-400 transition-colors duration-500">
                    {service.icon}
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-500">
                    {service.title}
                  </h3>
                  <p className="text-gray-300 mb-8 text-lg leading-relaxed">{service.description}</p>
                  
                  <div className="space-y-4 mb-8">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center group-hover:translate-x-2 transition-transform duration-300" style={{transitionDelay: `${idx * 100}ms`}}>
                        <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-4"></div>
                        <span className="text-gray-300 group-hover:text-white transition-colors duration-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <button 
                    onClick={() => window.open('https://wa.me/5599984650243', '_blank')}
                    className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25"
                  >
                    Solicitar Orçamento Premium
                  </button>
                </div>

                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="relative py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-5xl font-black mb-8">
                <span className="bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">
                  MAYCON FUMÊ
                </span>
              </h2>
              <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-8"></div>
              
              <p className="text-xl text-gray-300 mb-6 leading-relaxed">
                Mais de uma década dedicada à <span className="text-blue-400 font-semibold">excelência</span> em películas automotivas e arquitetônicas.
              </p>
              <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                Transformamos veículos comuns em máquinas de <span className="text-purple-400 font-semibold">alto padrão</span>, 
                utilizando apenas tecnologias premium e técnicas revolucionárias.
              </p>
              
              <div className="grid grid-cols-2 gap-8 mb-8">
                <div className="text-center p-6 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10">
                  <div className="text-4xl font-black bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">13+</div>
                  <div className="text-gray-400">Anos de Maestria</div>
                </div>
                <div className="text-center p-6 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10">
                  <div className="text-4xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">2K+</div>
                  <div className="text-gray-400">Obras Realizadas</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-3xl p-8 hover:scale-105 transition-transform duration-500">
                <h3 className="text-2xl font-bold text-white mb-8 text-center">Informações Exclusivas</h3>
                <div className="space-y-6">
                  <div className="flex items-center group hover:translate-x-2 transition-transform duration-300">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mr-4">
                      <MapPin className="text-white" size={20} />
                    </div>
                    <div>
                      <p className="text-white font-semibold">Localização Premium</p>
                      <p className="text-gray-400">Presidente Dutra, Maranhão</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center group hover:translate-x-2 transition-transform duration-300">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mr-4">
                      <Phone className="text-white" size={20} />
                    </div>
                    <div>
                      <p className="text-white font-semibold">Contato Direto</p>
                      <p className="text-gray-400">(99) 98465-0243</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center group hover:translate-x-2 transition-transform duration-300">
                    <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-red-500 rounded-2xl flex items-center justify-center mr-4">
                      <Clock className="text-white" size={20} />
                    </div>
                    <div>
                      <p className="text-white font-semibold">Horário VIP</p>
                      <p className="text-gray-400">Seg - Sex: 8h às 18h</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center group hover:translate-x-2 transition-transform duration-300">
                    <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl flex items-center justify-center mr-4">
                      <Instagram className="text-white" size={20} />
                    </div>
                    <div>
                      <p className="text-white font-semibold">Portfolio Online</p>
                      <p className="text-gray-400">@maycon_fume22</p>
                    </div>
                  </div>
                </div>
                
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-3xl blur-xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className="relative py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-5xl lg:text-6xl font-black mb-6">
              <span className="text-white">NOSSOS </span>
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                MASTERPIECES
              </span>
            </h2>
            <div className="h-1 w-32 mx-auto bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-6"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Cada projeto é uma obra de arte única, criada com precisão cirúrgica
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolio.map((item, index) => (
              <div
                key={item.id}
                className="group relative rounded-3xl overflow-hidden backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-blue-500/50 transition-all duration-700 hover:scale-105"
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Dark overlay with fumê effect */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                </div>
                
                <div className="p-6 relative z-10">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-500">
                    {item.title}
                  </h3>
                  <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">{item.description}</p>
                </div>

                {/* Hover glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl"></div>
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <button 
              onClick={() => window.open('https://instagram.com/maycon_fume22', '_blank')}
              className="group relative px-10 py-5 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 rounded-2xl font-bold text-lg hover:from-purple-500 hover:via-pink-500 hover:to-red-500 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25"
            >
              <div className="flex items-center">
                <Instagram className="mr-3 group-hover:animate-spin" size={24} />
                Explore Mais Criações
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400/20 to-pink-400/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="relative py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-5xl lg:text-6xl font-black mb-6">
              <span className="bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent">
                CONTATO
              </span>
              <span className="text-white"> VIP</span>
            </h2>
            <div className="h-1 w-20 mx-auto bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-6"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Transforme seu projeto em realidade com atendimento premium
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h3 className="text-3xl font-bold text-white mb-8">Canais Exclusivos</h3>
              <div className="space-y-8">
                <div className="group flex items-center p-6 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-green-500/50 transition-all duration-500 hover:scale-105">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mr-6">
                    <MessageCircle className="text-white" size={24} />
                  </div>
                  <div>
                    <p className="text-white font-bold text-lg">WhatsApp Premium</p>
                    <p className="text-gray-400">(99) 98465-0243</p>
                    <p className="text-green-400 text-sm">Resposta instantânea</p>
                  </div>
                </div>
                
                <div className="group flex items-center p-6 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-blue-500/50 transition-all duration-500 hover:scale-105">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mr-6">
                    <MapPin className="text-white" size={24} />
                  </div>
                  <div>
                    <p className="text-white font-bold text-lg">Localização Estratégica</p>
                    <p className="text-gray-400">Presidente Dutra, MA</p>
                    <p className="text-blue-400 text-sm">Atendimento presencial</p>
                  </div>
                </div>
                
                <div className="group flex items-center p-6 rounded-2xl backdrop-blur-xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 hover:border-purple-500/50 transition-all duration-500 hover:scale-105">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mr-6">
                    <Instagram className="text-white" size={24} />
                  </div>
                  <div>
                    <p className="text-white font-bold text-lg">Portfolio Online</p>
                    <p className="text-gray-400">@maycon_fume22</p>
                    <p className="text-purple-400 text-sm">Atualizações diárias</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="backdrop-blur-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-3xl p-8 hover:scale-105 transition-transform duration-500">
                <h3 className="text-3xl font-bold text-white mb-8 text-center">Orçamento Instantâneo</h3>
                <p className="text-gray-300 mb-8 text-center leading-relaxed">
                  Receba um orçamento personalizado em minutos. Nossa equipe está pronta para transformar sua visão em realidade.
                </p>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-center justify-center text-center p-4 rounded-xl bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20">
                    <CheckCircle className="text-green-400 mr-3" size={20} />
                    <span className="text-white">Análise gratuita do projeto</span>
                  </div>
                  <div className="flex items-center justify-center text-center p-4 rounded-xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/20">
                    <CheckCircle className="text-blue-400 mr-3" size={20} />
                    <span className="text-white">Orçamento sem compromisso</span>
                  </div>
                  <div className="flex items-center justify-center text-center p-4 rounded-xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20">
                    <CheckCircle className="text-purple-400 mr-3" size={20} />
                    <span className="text-white">Atendimento especializado</span>
                  </div>
                </div>
                
                <button 
                  onClick={() => window.open('https://wa.me/5599984650243?text=Olá! Gostaria de solicitar um orçamento premium para películas.', '_blank')}
                  className="w-full py-5 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-green-500/25"
                >
                  <div className="flex items-center justify-center">
                    <MessageCircle className="mr-3" size={24} />
                    Iniciar Conversa Premium
                  </div>
                </button>
                
                {/* Glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-blue-500/10 rounded-3xl blur-xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-16 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h3 className="text-3xl font-bold bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent mb-4">
              Maycon Fumê
            </h3>
            <p className="text-gray-400 mb-6">Películas Premium há mais de 13 anos</p>
            <div className="h-0.5 w-24 mx-auto bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-6"></div>
            <p className="text-gray-500 text-sm">
              © 2024 Maycon Fumê. Todos os direitos reservados. Excelência em cada projeto.
            </p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Float Button */}
      <button 
        onClick={() => window.open('https://wa.me/5599984650243', '_blank')}
        className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 rounded-full shadow-2xl shadow-green-500/25 transition-all duration-300 hover:scale-110 z-50 flex items-center justify-center"
      >
        <MessageCircle size={28} className="text-white" />
        <div className="absolute inset-0 bg-gradient-to-r from-green-400/30 to-emerald-400/30 rounded-full blur-xl animate-pulse"></div>
      </button>
    </div>
  );
};

export default App;
