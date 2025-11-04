import React from "react";
import { motion } from "framer-motion";
void motion;
import { Link } from "react-router-dom";
import SplitText from "./SplitText";
import GridMotion from "./GridMotion";
import NavBar from "./Navbar";
import Footer from "./Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ArrowRight,
  Sparkles,
  Brain,
  Zap,
  Shield,
  CheckCircle2,
} from "lucide-react";

/**
 * Enhanced Home page with hero section, features preview, and CTA
 * Uses Framer Motion for animations and shadcn/ui for consistent styling
 */
const handleAnimationComplete = () => {
  console.log('All letters have animated!');
};

const items = [
  "src/assets/pic1.jpeg",
  "src/assets/pic2.jpeg",
  "src/assets/pic3.jpeg",
  "src/assets/pic4.jpeg",
  "src/assets/pic5.jpeg",
  "src/assets/pic6.jpeg",
  "src/assets/pic1.jpeg",
  "src/assets/pic2.jpeg",
  "src/assets/pic3.jpeg",
  "src/assets/pic4.jpeg",
  "src/assets/pic5.jpeg",
  "src/assets/pic6.jpeg",
  "src/assets/pic1.jpeg",
  "src/assets/pic2.jpeg",
  "src/assets/pic3.jpeg",
  "src/assets/pic4.jpeg",
  "src/assets/pic5.jpeg",
  "src/assets/pic6.jpeg",
  "src/assets/pic1.jpeg",
  "src/assets/pic2.jpeg",
  "src/assets/pic3.jpeg",
  "src/assets/pic4.jpeg",
  "src/assets/pic5.jpeg",
  "src/assets/pic6.jpeg",
  "src/assets/pic1.jpeg",
  "src/assets/pic2.jpeg",
  "src/assets/pic3.jpeg",
  "src/assets/pic4.jpeg",
  "src/assets/pic5.jpeg",
  "src/assets/pic6.jpeg",
];

const features = [
  {
    icon: Brain,
    title: "AI-Powered",
    description: "Advanced machine learning for personalized insights",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Real-time processing and instant results",
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description: "Your data is encrypted and protected",
  },
];

const Home = () => {
  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-x-hidden">
      {/* Navbar */}
      <NavBar />

      {/* Hero Section with Background */}
      <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Grid Motion */}
        <div className="absolute inset-0 z-0">
          <GridMotion items={items} className="" />
        </div>

        {/* Overlay for better text readability */}
        <div className="absolute inset-0 z-[5] bg-background/40 " />

        {/* Hero Content */}
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 py-20">
          <div className="container mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center text-center mb-16"
            >
              {/* Hero Card */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="w-full max-w-4xl bg-glass gradient-border px-8 py-12 rounded-2xl backdrop-blur-3xl shadow-2xl"
              >
                <SplitText
                  text="Your AI guide to smarter faster wellness!"
                  className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-center mb-6"
                  delay={100}
                  duration={0.2}
                  ease="power3.out"
                  splitType="chars"
                  from={{ opacity: 0, y: 40 }}
                  to={{ opacity: 1, y: 0 }}
                  threshold={0.1}
                  rootMargin="-100px"
                  textAlign="center"
                  onLetterAnimationComplete={handleAnimationComplete}
                />
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
                >
                  Transform your wellness journey with AI-powered insights, personalized recommendations, and real-time health tracking.
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1, duration: 0.5 }}
                  className="flex flex-col sm:flex-row gap-4 justify-center"
                >
                  <Button size="lg" className="group text-base px-8" asChild>
                    <Link to="/Features">
                      Get Started
                      <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" className="text-base px-8" asChild>
                    <Link to="/Contact">
                      Learn More
                    </Link>
                  </Button>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Preview Section */}
      <section className="relative z-10 w-full px-4 sm:px-6 lg:px-8 py-20 bg-background">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, type: "spring" }}
              className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-2xl mb-6"
            >
              <Sparkles className="w-8 h-8 text-primary" />
            </motion.div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Why Choose Apex-Vitality?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Experience the future of wellness with cutting-edge technology
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ y: -5 }}
                >
                  <Card className="bg-glass gradient-border backdrop-blur-xl h-full hover:shadow-lg transition-all">
                    <CardHeader>
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4"
                      >
                        <Icon className="w-6 h-6 text-primary" />
                      </motion.div>
                      <CardTitle className="text-xl mb-2">{feature.title}</CardTitle>
                      <CardDescription className="text-base">
                        {feature.description}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 w-full px-4 sm:px-6 lg:px-8 py-20 bg-gradient-to-br from-primary/10 to-primary/5">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <Card className="bg-glass gradient-border backdrop-blur-xl border-2 border-primary/20">
              <CardHeader>
                <CardTitle className="text-3xl sm:text-4xl mb-4">
                  Ready to Transform Your Wellness Journey?
                </CardTitle>
                <CardDescription className="text-lg">
                  Join thousands of users who are already experiencing the benefits of AI-driven wellness
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
                  <Button size="lg" className="group text-base px-8" asChild>
                    <Link to="/Login">
                      Get Started Free
                      <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" className="text-base px-8" asChild>
                    <Link to="/Features">
                      Explore Features
                    </Link>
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

export default Home;

