"use client"

import { useRouter } from "next/navigation"
import { 
  ArrowDown, 
  Home as HomeIcon, 
  Building2, 
  Eye, 
  TrendingUp,
  Shield,
  Lock,
  Link as LinkIcon,
  EyeOff,
  Cloud,
  FileLock,
  BarChart3,
  Clock,
  UserPlus,
  MapPin,
  Upload,
  Palette,
  Share2,
  CheckCircle2,
  ArrowRight
} from "lucide-react"
import { motion } from "framer-motion"
import { ShinyButton } from "@/components/ui/shiny-button"
import { useSmoothScroll } from "@/components/providers/smooth-scroll-provider"
import { useEffect, useState } from "react"

const fadeIn = {
  hidden: { opacity: 0, y: 64 },
  visible: { opacity: 1, y: 0 },
}

// Floating particles component
const FloatingParticles = () => {
  const [particles, setParticles] = useState<Array<{
    id: number
    x: number
    y: number
    size: number
    duration: number
    delay: number
  }>>([])

  useEffect(() => {
    setParticles(
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 4 + 2,
        duration: Math.random() * 20 + 10,
        delay: Math.random() * 5,
      }))
    )
  }, [])

  if (particles.length === 0) return null

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-primary/20 blur-sm"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, particle.x % 20 - 10, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  )
}

// Animated gradient orb
const GradientOrb = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl opacity-30"
        style={{
          background: "radial-gradient(circle, rgba(1,153,102,0.4) 0%, rgba(1,153,102,0.1) 50%, transparent 70%)",
        }}
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      <motion.div
        className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full blur-3xl opacity-20"
        style={{
          background: "radial-gradient(circle, rgba(1,153,102,0.3) 0%, transparent 70%)",
        }}
        animate={{
          scale: [1, 1.3, 1],
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </div>
  )
}

// Feature icons animation
const FeatureIcons = () => {
  const features = [
    { icon: HomeIcon, delay: 0 },
    { icon: Building2, delay: 0.2 },
    { icon: Eye, delay: 0.4 },
    { icon: TrendingUp, delay: 0.6 },
  ]

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <div className="relative w-full h-full">
        {features.map((feature, index) => {
          const Icon = feature.icon
          const angle = (index * 360) / features.length
          const radius = 200
          const x = Math.cos((angle * Math.PI) / 180) * radius
          const y = Math.sin((angle * Math.PI) / 180) * radius

          return (
            <motion.div
              key={index}
              className="absolute"
              style={{
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                transform: "translate(-50%, -50%)",
              }}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: [0.3, 0.6, 0.3],
                scale: [1, 1.2, 1],
                rotate: [0, 360],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                delay: feature.delay,
                ease: "linear",
              }}
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 backdrop-blur-sm border border-primary/20">
                <Icon className="h-8 w-8 text-primary" />
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

export default function Home() {
  const router = useRouter()
  const { scrollTo } = useSmoothScroll()

  return (
    <div className="flex flex-col gap-20 scroll-smooth lg:snap-y lg:snap-mandatory bg-background">
      {/* Hero Section */}
      <motion.section
        className="relative flex min-h-[95vh] flex-col items-center justify-center overflow-hidden px-4 py-20 lg:snap-start bg-background"
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        transition={{ duration: 0.9, ease: "easeOut" }}
      >
        {/* Enhanced background gradients */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(1,153,102,0.2),_transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(1,153,102,0.1),_transparent_50%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
        
        {/* Animated grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(1,153,102,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(1,153,102,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
        
        {/* Dynamic animated elements */}
        <GradientOrb />
        <FloatingParticles />
        <FeatureIcons />
        
        {/* Animated connecting lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
          <motion.path
            d="M 50 50 Q 200 200, 350 50 T 650 50"
            stroke="rgba(1,153,102,0.3)"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.3 }}
            transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
          />
          <motion.path
            d="M 100 400 Q 300 300, 500 400 T 900 400"
            stroke="rgba(1,153,102,0.3)"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.3 }}
            transition={{ duration: 4, repeat: Infinity, repeatType: "reverse", delay: 1 }}
          />
        </svg>
        
        <div className="container relative mx-auto text-center space-y-8">
          <motion.h1 
            className="text-5xl font-bold tracking-tight md:text-7xl lg:text-8xl"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <span className="bg-gradient-to-r from-white via-primary-300 to-white bg-[length:200%_auto] bg-clip-text text-transparent animate-[shiny-button_3s_linear_infinite]">
              HOWSEE
            </span>
          </motion.h1>
          <motion.p 
            className="mx-auto max-w-3xl text-xl text-muted-foreground md:text-2xl lg:text-3xl leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Where serious buyers walk through properties before they visit.
          </motion.p>
          <motion.div 
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <ShinyButton 
              onClick={() => router.push("/signup")}
              className="text-base px-8 py-6"
            >
              Start Free Trial
            </ShinyButton>
            <button
              onClick={() => router.push("/pricing")}
              className="group inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-6 py-3 text-sm font-medium text-foreground transition-all hover:border-primary/50 hover:bg-primary/10 hover:scale-105"
            >
              <span>View Demo</span>
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-1" />
            </button>
          </motion.div>
        </div>
      </motion.section>

      {/* Positioning Strip */}
      <motion.section
        className="relative py-16 px-4 bg-primary/5 border-y border-primary/10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
      >
        <div className="container mx-auto text-center max-w-4xl">
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-4 text-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Built for Real Estate Professionals
          </motion.h2>
          <motion.p
            className="text-lg md:text-xl text-muted-foreground leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            Designed specifically for contractors, developers, and property marketing teams who need secure, professional, and data-driven property presentation tools.
          </motion.p>
        </div>
      </motion.section>

      {/* Security & Privacy Section */}
      <motion.section
        className="relative py-24 px-4 bg-background"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
      >
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Built for Privacy and Control
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                HOWSEE gives you full control over how your properties are shared online.
              </p>
              <ul className="space-y-4">
                {[
                  { icon: Lock, text: "Password-protected tour access" },
                  { icon: LinkIcon, text: "Expiring private links" },
                  { icon: EyeOff, text: "No public address exposure" },
                  { icon: Cloud, text: "Secure cloud hosting" },
                  { icon: FileLock, text: "Encrypted data handling" },
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    className="flex items-center gap-4"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                  >
                    <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <span className="text-foreground">{item.text}</span>
                  </motion.li>
                ))}
              </ul>
              <motion.p
                className="mt-8 text-muted-foreground italic"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.9 }}
              >
                Protect your listings while still delivering a powerful buyer experience.
              </motion.p>
            </motion.div>
            <motion.div
              className="relative h-[400px] rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 overflow-hidden"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-4 p-8">
                  <Shield className="h-24 w-24 text-primary/40 mx-auto" />
                  <p className="text-muted-foreground">Secure Property Showcase</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* ROI / Analytics Section */}
      <motion.section
        className="relative py-24 px-4 bg-card/50"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
      >
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              className="relative h-[400px] rounded-2xl bg-gradient-to-br from-primary/20 to-primary/5 border border-primary/20 overflow-hidden order-2 md:order-1"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center space-y-4 p-8">
                  <BarChart3 className="h-24 w-24 text-primary/40 mx-auto" />
                  <p className="text-muted-foreground">Analytics Dashboard</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              className="order-1 md:order-2"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Turn Views into Real Buyers
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                HOWSEE is more than a 3D viewer. It is a sales intelligence tool.
              </p>
              <p className="text-foreground font-semibold mb-6">
                Track performance metrics for every property:
              </p>
              <ul className="space-y-4">
                {[
                  { icon: Eye, text: "Total views" },
                  { icon: Clock, text: "Visitor engagement time" },
                  { icon: UserPlus, text: "Lead submissions" },
                  { icon: MapPin, text: "Most viewed areas" },
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    className="flex items-center gap-4"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                  >
                    <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
                      <item.icon className="h-5 w-5 text-primary" />
                    </div>
                    <span className="text-foreground">{item.text}</span>
                  </motion.li>
                ))}
              </ul>
              <motion.p
                className="mt-8 text-muted-foreground"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
              >
                Make smarter decisions and optimize how you present your properties.
              </motion.p>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* How It Works Section */}
      <motion.section
        className="relative py-24 px-4 bg-background"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
      >
        <div className="container mx-auto max-w-6xl">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
              How It Works
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get started with HOWSEE in three simple steps
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                number: "01",
                title: "Upload Your Tour",
                description: "Connect your Matterport account or upload your 3D scan files securely to the HOWSEE platform.",
                icon: Upload,
              },
              {
                number: "02",
                title: "Customize & Brand",
                description: "Add your company branding, configure privacy settings, and set up property details.",
                icon: Palette,
              },
              {
                number: "03",
                title: "Share & Convert",
                description: "Share private tour links, embed on your website, or integrate into your sales workflow to start capturing leads instantly.",
                icon: Share2,
              },
            ].map((step, index) => (
              <motion.div
                key={index}
                className="relative p-8 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all group"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <div className="flex items-start gap-4 mb-6">
                  <div className="text-5xl font-bold text-primary/20 group-hover:text-primary/40 transition-colors">
                    {step.number}
                  </div>
                  <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 group-hover:bg-primary/20 transition-colors">
                    <step.icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-foreground">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Final CTA Section */}
      <motion.section
        className="relative py-24 px-4 bg-gradient-to-b from-background via-primary/5 to-background"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
      >
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
              Start Showcasing Properties the Smart Way
            </h2>
            <p className="text-xl text-muted-foreground mb-12 leading-relaxed max-w-2xl mx-auto">
              Join forward-thinking real estate professionals using HOWSEE to present properties securely, increase buyer engagement, and convert interest into real sales.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <ShinyButton
                onClick={() => router.push("/pricing")}
                className="text-base px-8 py-6"
              >
                View Pricing
              </ShinyButton>
              <button
                onClick={() => router.push("/signup")}
                className="group inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-8 py-6 text-base font-medium text-foreground transition-all hover:border-primary/50 hover:bg-primary/10 hover:scale-105"
              >
                <span>Start Free Trial</span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </div>
  )
}
