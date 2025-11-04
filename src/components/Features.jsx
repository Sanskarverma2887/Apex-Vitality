import React, { useState } from "react";
import { motion } from "framer-motion";
void motion;
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import NavBar from "./Navbar";
import Footer from "./Footer";
import {
  Brain,
  Zap,
  Shield,
  BarChart3,
  Users,
  Smartphone,
  Sparkles,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

/**
 * Features page showcasing wellness AI capabilities
 * Uses shadcn/ui components for structure and react-bits for interactive elements
 */
const Features = () => {
  const [selectedFeature, setSelectedFeature] = useState(0);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [progress] = useState(75);

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Insights",
      description:
        "Get personalized wellness recommendations powered by advanced machine learning algorithms that understand your unique health profile.",
      color: "from-purple-500 to-pink-500",
      benefits: [
        "Real-time health analysis",
        "Predictive wellness trends",
        "Personalized recommendations",
      ],
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description:
        "Experience instant responses and seamless interactions. Our optimized platform delivers results in milliseconds.",
      color: "from-yellow-500 to-orange-500",
      benefits: [
        "Sub-second response times",
        "Real-time processing",
        "Optimized performance",
      ],
    },
    {
      icon: Shield,
      title: "Privacy First",
      description:
        "Your health data is encrypted and secure. We prioritize your privacy with enterprise-grade security measures.",
      color: "from-blue-500 to-cyan-500",
      benefits: [
        "End-to-end encryption",
        "HIPAA compliant",
        "Zero data sharing",
      ],
    },
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description:
        "Track your progress with comprehensive analytics and visualizations that help you understand your wellness journey.",
      color: "from-green-500 to-emerald-500",
      benefits: [
        "Detailed progress tracking",
        "Visual data insights",
        "Trend analysis",
      ],
    },
    {
      icon: Users,
      title: "Community Support",
      description:
        "Connect with a community of wellness enthusiasts and share your journey with like-minded individuals.",
      color: "from-indigo-500 to-purple-500",
      benefits: [
        "Community forums",
        "Expert guidance",
        "Peer support",
      ],
    },
    {
      icon: Smartphone,
      title: "Cross-Platform",
      description:
        "Access your wellness data anywhere, anytime. Available on iOS, Android, and web platforms.",
      color: "from-pink-500 to-rose-500",
      benefits: [
        "Mobile apps",
        "Web dashboard",
        "Sync across devices",
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <div className="min-h-screen bg-background text-foreground relative">
      <NavBar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-6"
            >
              <Sparkles className="w-8 h-8 text-primary" />
            </motion.div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Powerful Features for Your Wellness Journey
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
              Discover how our AI-powered platform transforms your approach to wellness
            </p>
          </motion.div>

          {/* Interactive Demo Section */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="mb-16"
          >
            <Card className="bg-glass gradient-border backdrop-blur-xl border-2">
              <CardHeader>
                <CardTitle className="text-2xl">Try It Out</CardTitle>
                <CardDescription>
                  Explore our interactive features and see how they work
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium mb-1">Enable Notifications</p>
                    <p className="text-sm text-muted-foreground">
                      Get real-time wellness updates
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-pressed={notificationsEnabled}
                    onClick={() => setNotificationsEnabled(v => !v)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${notificationsEnabled ? "bg-primary" : "bg-input"}`}
                  >
                    <span
                      className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${notificationsEnabled ? "translate-x-5" : "translate-x-1"}`}
                    />
                  </button>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium">Your Progress</p>
                    <p className="text-sm text-muted-foreground">{progress}%</p>
                  </div>
                  <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const isSelected = selectedFeature === index;
              
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  whileHover={{ y: -5 }}
                  onClick={() => setSelectedFeature(index)}
                >
                  <Card
                    className={`cursor-pointer transition-all duration-300 h-full ${
                      isSelected
                        ? "ring-2 ring-primary shadow-lg scale-[1.02]"
                        : "hover:shadow-md"
                    } bg-glass gradient-border backdrop-blur-xl`}
                  >
                    <CardHeader>
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} mb-4`}
                      >
                        <Icon className="w-6 h-6 text-white" />
                      </motion.div>
                      <CardTitle className="text-xl mb-2">{feature.title}</CardTitle>
                      <CardDescription className="text-base">
                        {feature.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 mb-4">
                        {feature.benefits.map((benefit, i) => (
                          <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 * i }}
                            className="flex items-center gap-2 text-sm"
                          >
                            <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                            <span>{benefit}</span>
                          </motion.li>
                        ))}
                      </ul>
                      <Button
                        variant="outline"
                        className="w-full group"
                        onClick={(e) => {
                          e.stopPropagation();
                          // Handle feature action
                        }}
                      >
                        Learn More
                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-20 text-center"
          >
            <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-2 border-primary/20">
              <CardHeader>
                <CardTitle className="text-3xl mb-2">
                  Ready to Transform Your Wellness Journey?
                </CardTitle>
                <CardDescription className="text-lg">
                  Join thousands of users who have already discovered the power of AI-driven wellness
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="group">
                    Get Started
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <Button variant="outline" size="lg">
                    Learn More
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Features;

