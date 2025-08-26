"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Input } from "@/components/ui/input"
import {
  Play,
  ArrowRight,
  Check,
  Star,
  ChevronLeft,
  ChevronRight,
  Zap,
  Globe,
  Bot,
  Video,
  Palette,
  TrendingUp,
  Menu,
  X,
} from "lucide-react"

export default function SkyHelixLanding() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)
  const [counters, setCounters] = useState({ growth: 0, workflows: 0, roi: 0 })
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  // Animated counters
  useEffect(() => {
    const timer = setTimeout(() => {
      setCounters({ growth: 200, workflows: 50000, roi: 10 })
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMobileMenuOpen(false)
  }

  const testimonials = [
    {
      name: "Sarah Chen",
      company: "TechFlow Inc",
      content: "SkyHelix transformed our workflow automation. We saw 300% efficiency gains in just 2 months.",
      rating: 5,
    },
    {
      name: "Marcus Rodriguez",
      company: "Digital Dynamics",
      content: "Their AI agents handle our customer support flawlessly. Best investment we've made.",
      rating: 5,
    },
    {
      name: "Emily Watson",
      company: "Creative Studios",
      content: "The video editing and creative services are top-notch. Our content engagement skyrocketed.",
      rating: 5,
    },
  ]

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "glass backdrop-blur-xl bg-background/90 border-b border-border/50"
            : "glass backdrop-blur-md bg-background/70"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div
              className="text-2xl font-bold font-poppins gradient-text cursor-pointer"
              onClick={() => scrollToSection("hero")}
            >
              SkyHelix
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {[
                { name: "HOME", id: "hero" },
                { name: "SERVICES", id: "services" },
                { name: "RESULTS", id: "results" },
                { name: "PRICING", id: "pricing" },
                { name: "TESTIMONIALS", id: "testimonials" },
                { name: "FAQ", id: "faq" },
                { name: "CONTACT", id: "contact" },
              ].map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.id)}
                  className="text-sm font-medium uppercase tracking-wide hover:text-primary transition-all duration-300 relative group"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary to-secondary group-hover:w-full transition-all duration-300 neon-glow"></span>
                </button>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden md:block">
              <Button
                onClick={() => scrollToSection("contact")}
                className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-primary-foreground font-semibold px-6 py-2 rounded-full neon-glow transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/25"
              >
                Get Started
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg glass glass-hover"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 glass backdrop-blur-xl bg-background/95 border-b border-border/50">
            <nav className="px-4 py-6 space-y-4">
              {[
                { name: "HOME", id: "hero" },
                { name: "SERVICES", id: "services" },
                { name: "RESULTS", id: "results" },
                { name: "PRICING", id: "pricing" },
                { name: "TESTIMONIALS", id: "testimonials" },
                { name: "FAQ", id: "faq" },
                { name: "CONTACT", id: "contact" },
              ].map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left text-lg font-medium uppercase tracking-wide hover:text-primary transition-colors py-2 neon-glow-text"
                >
                  {item.name}
                </button>
              ))}
              <Button
                onClick={() => scrollToSection("contact")}
                className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-primary-foreground font-semibold py-3 rounded-full neon-glow mt-4"
              >
                Get Started
              </Button>
            </nav>
          </div>
        )}
      </header>

      {/* Floating Background Elements */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl floating-blob"></div>
        <div
          className="absolute top-40 right-20 w-48 h-48 bg-secondary/20 rounded-full blur-3xl floating-blob"
          style={{ animationDelay: "2s" }}
        ></div>
        <div
          className="absolute bottom-20 left-1/3 w-56 h-56 bg-accent/20 rounded-full blur-3xl floating-blob"
          style={{ animationDelay: "4s" }}
        ></div>
      </div>

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center px-4 sm:px-6 lg:px-8 pt-16">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Text Content */}
            <div className="space-y-8 fade-in-up">
              <div className="space-y-4">
                <Badge className="glass glass-hover px-4 py-2 mt-4 text-sm font-medium bg-gradient-to-r from-primary/20 text-white to-secondary/20 border border-primary/30 neon-glow">
                  🚀 Automating Growth. Elevating Creativity.
                </Badge>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-poppins leading-tight">
                  <span className="gradient-text">Boost Your Business</span>
                  <br />
                  with Automation & Creativity
                </h1>
                <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl leading-relaxed">
                  SkyHelix delivers intelligent automation, website development, AI agents, video editing, and creative
                  marketing solutions that transform your business operations.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-primary-foreground font-semibold px-8 py-4 rounded-xl neon-glow transition-all duration-300 hover:scale-105"
                >
                  Start Free Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="glass glass-hover border-border/50 text-foreground font-semibold px-8 py-4 rounded-xl bg-transparent"
                >
                  <Play className="mr-2 h-5 w-5" />
                  Watch Demo
                </Button>
              </div>

              {/* Trusted By Logos */}
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">Trusted by industry leaders</p>
                <div className="flex flex-wrap items-center gap-8 opacity-60">
                  {["Google", "Meta", "Adobe", "LinkedIn", "Microsoft"].map((company) => (
                    <div
                      key={company}
                      className="text-lg font-semibold hover:opacity-100 transition-opacity cursor-pointer"
                    >
                      {company}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - 3D Model */}
            <div className="relative h-[500px] lg:h-[600px] mt-4 slide-in-right">
              <div className="w-full h-full rounded-2xl glass overflow-hidden">
                <iframe src='https://my.spline.design/robotfollowcursorforlandingpage-3PW3PUbyLB47XEiBdtKRKzfn/' frameborder='0' width='100%' height='100%'></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-poppins gradient-text">Our Expertise</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Comprehensive solutions that drive growth and enhance creativity across all aspects of your business
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Automation & AI Solutions */}
            <Card className="glass glass-hover p-8 rounded-2xl group">
              <CardContent className="space-y-6 p-0">
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-xl bg-primary/20 group-hover:bg-primary/30 transition-colors">
                    <Zap className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold font-poppins">Automation & AI Solutions</h3>
                </div>
                <div className="grid gap-4">
                  <div className="flex items-center space-x-3">
                    <Globe className="h-5 w-5 text-accent" />
                    <span>Website Development & Optimization</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Bot className="h-5 w-5 text-accent" />
                    <span>AI Agents & Chatbots</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <TrendingUp className="h-5 w-5 text-accent" />
                    <span>Business Process Automation</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Creative Media Solutions */}
            <Card className="glass glass-hover p-8 rounded-2xl group">
              <CardContent className="space-y-6 p-0">
                <div className="flex items-center space-x-4">
                  <div className="p-3 rounded-xl bg-secondary/20 group-hover:bg-secondary/30 transition-colors">
                    <Palette className="h-8 w-8 text-secondary" />
                  </div>
                  <h3 className="text-2xl font-bold font-poppins">Creative Media Solutions</h3>
                </div>
                <div className="grid gap-4">
                  <div className="flex items-center space-x-3">
                    <Video className="h-5 w-5 text-accent" />
                    <span>Video Editing & Production</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Palette className="h-5 w-5 text-accent" />
                    <span>Graphic Design & Branding</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <TrendingUp className="h-5 w-5 text-accent" />
                    <span>Social Media Marketing</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Results/Stats Section */}
      <section id="results" className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-poppins gradient-text">
              Proven Results You Can Trust
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Our track record speaks for itself with measurable outcomes that drive real business growth
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="glass glass-hover p-8 rounded-2xl text-center group">
              <CardContent className="space-y-4 p-0">
                <div className="text-4xl sm:text-5xl font-bold gradient-text">{counters.growth}%</div>
                <h3 className="text-xl font-semibold">Growth in Engagement</h3>
                <p className="text-muted-foreground">Average increase across all client campaigns</p>
              </CardContent>
            </Card>

            <Card className="glass glass-hover p-8 rounded-2xl text-center group">
              <CardContent className="space-y-4 p-0">
                <div className="text-4xl sm:text-5xl font-bold gradient-text">
                  {counters.workflows.toLocaleString()}+
                </div>
                <h3 className="text-xl font-semibold">Automated Workflows</h3>
                <p className="text-muted-foreground">Successfully deployed and optimized</p>
              </CardContent>
            </Card>

            <Card className="glass glass-hover p-8 rounded-2xl text-center group">
              <CardContent className="space-y-4 p-0">
                <div className="text-4xl sm:text-5xl font-bold gradient-text">{counters.roi}x</div>
                <h3 className="text-xl font-semibold">ROI in Campaigns</h3>
                <p className="text-muted-foreground">Return on investment for marketing efforts</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-poppins gradient-text">
              Flexible Pricing for Every Business
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Choose the perfect plan that scales with your growth and automation needs
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Basic Plan */}
            <Card className="glass glass-hover p-8 rounded-2xl">
              <CardContent className="space-y-6 p-0">
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold font-poppins">Basic</h3>
                  <div className="text-4xl font-bold">
                    $999<span className="text-lg text-muted-foreground">/month</span>
                  </div>
                  <p className="text-muted-foreground">Perfect for small businesses getting started</p>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-3">
                    <Check className="h-5 w-5 text-primary" />
                    <span>Basic Website Development</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Check className="h-5 w-5 text-primary" />
                    <span>Simple Automation Setup</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Check className="h-5 w-5 text-primary" />
                    <span>Email Support</span>
                  </li>
                </ul>
                <Button className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-primary-foreground font-semibold py-3 rounded-xl">
                  Get Started
                </Button>
              </CardContent>
            </Card>

            {/* Pro Plan */}
            <Card className="glass glass-hover p-8 rounded-2xl border-primary/50 neon-glow relative">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-gradient-to-r from-primary to-secondary text-primary-foreground px-4 py-1">
                  Most Popular
                </Badge>
              </div>
              <CardContent className="space-y-6 p-0">
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold font-poppins">Pro</h3>
                  <div className="text-4xl font-bold">
                    $2,499<span className="text-lg text-muted-foreground">/month</span>
                  </div>
                  <p className="text-muted-foreground">Ideal for growing businesses</p>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-3">
                    <Check className="h-5 w-5 text-primary" />
                    <span>Advanced Website & AI Agents</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Check className="h-5 w-5 text-primary" />
                    <span>Video Editing & Graphics</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Check className="h-5 w-5 text-primary" />
                    <span>Priority Support</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Check className="h-5 w-5 text-primary" />
                    <span>Monthly Strategy Calls</span>
                  </li>
                </ul>
                <Button className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-primary-foreground font-semibold py-3 rounded-xl neon-glow">
                  Get Started
                </Button>
              </CardContent>
            </Card>

            {/* Premium Plan */}
            <Card className="glass glass-hover p-8 rounded-2xl">
              <CardContent className="space-y-6 p-0">
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold font-poppins">Premium</h3>
                  <div className="text-4xl font-bold">
                    $4,999<span className="text-lg text-muted-foreground">/month</span>
                  </div>
                  <p className="text-muted-foreground">Complete solution for enterprises</p>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-3">
                    <Check className="h-5 w-5 text-primary" />
                    <span>Full-Stack Development</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Check className="h-5 w-5 text-primary" />
                    <span>Custom AI Solutions</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Check className="h-5 w-5 text-primary" />
                    <span>24/7 Dedicated Support</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Check className="h-5 w-5 text-primary" />
                    <span>Weekly Strategy Sessions</span>
                  </li>
                </ul>
                <Button className="w-full bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-primary-foreground font-semibold py-3 rounded-xl">
                  Get Started
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-poppins gradient-text">
              What Our Clients Say
            </h2>
            <p className="text-lg text-muted-foreground">Real results from real businesses that trust SkyHelix</p>
          </div>

          <div className="relative">
            <Card className="glass glass-hover p-8 rounded-2xl">
              <CardContent className="space-y-6 p-0">
                <div className="flex justify-center space-x-1 mb-4">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                  ))}
                </div>
                <blockquote className="text-xl text-center leading-relaxed">
                  "{testimonials[currentTestimonial].content}"
                </blockquote>
                <div className="text-center">
                  <div className="font-semibold text-lg">{testimonials[currentTestimonial].name}</div>
                  <div className="text-muted-foreground">{testimonials[currentTestimonial].company}</div>
                </div>
              </CardContent>
            </Card>

            {/* Navigation Buttons */}
            <div className="flex justify-center space-x-4 mt-8">
              <Button
                variant="outline"
                size="sm"
                onClick={prevTestimonial}
                className="glass glass-hover rounded-full p-2 bg-transparent"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={nextTestimonial}
                className="glass glass-hover rounded-full p-2 bg-transparent"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-poppins gradient-text">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground">Everything you need to know about our services and process</p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1" className="glass rounded-xl px-6">
              <AccordionTrigger className="text-left hover:text-primary">
                How quickly can you implement automation solutions?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Most automation solutions can be implemented within 2-4 weeks, depending on complexity. We start with a
                comprehensive audit of your current processes and then develop a customized automation strategy that
                delivers immediate value.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="glass rounded-xl px-6">
              <AccordionTrigger className="text-left hover:text-primary">
                Do you provide ongoing support and maintenance?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Yes, all our plans include ongoing support and maintenance. We monitor your systems 24/7, provide
                regular updates, and offer dedicated support channels to ensure everything runs smoothly.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="glass rounded-xl px-6">
              <AccordionTrigger className="text-left hover:text-primary">
                Can you integrate with our existing tools and platforms?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Absolutely. We specialize in creating seamless integrations with popular business tools like CRM
                systems, marketing platforms, e-commerce solutions, and more. Our team ensures all your systems work
                together harmoniously.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="glass rounded-xl px-6">
              <AccordionTrigger className="text-left hover:text-primary">
                What makes SkyHelix different from other agencies?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                We combine technical expertise with creative innovation. Our unique approach integrates automation, AI,
                and creative services under one roof, ensuring cohesive solutions that drive both efficiency and
                engagement.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="py-16 px-4 sm:px-6 lg:px-8 border-t border-border/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Logo and Tagline */}
            <div className="space-y-4">
              <div className="text-2xl font-bold font-poppins gradient-text">SkyHelix</div>
              <p className="text-muted-foreground">Automating Growth. Elevating Creativity.</p>
              <div className="flex space-x-4">
                {["Twitter", "LinkedIn", "Instagram"].map((social) => (
                  <div
                    key={social}
                    className="w-10 h-10 glass glass-hover rounded-full flex items-center justify-center cursor-pointer"
                  >
                    <span className="text-sm">{social[0]}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="font-semibold">Services</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Automation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    AI Agents
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Web Development
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Video Editing
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Company</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition-colors">
                    Privacy
                  </a>
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div className="space-y-4">
              <h4 className="font-semibold">Stay Updated</h4>
              <p className="text-muted-foreground text-sm">Get the latest insights on automation and creativity.</p>
              <div className="flex space-x-2">
                <Input placeholder="Enter your email" className="glass border-border/50 focus:border-primary" />
                <Button className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-primary-foreground px-6">
                  Subscribe
                </Button>
              </div>
            </div>
          </div>

          <div className="border-t border-border/50 mt-12 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 SkyHelix. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
