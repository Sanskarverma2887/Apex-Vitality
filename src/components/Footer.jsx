import React from "react";
import { motion } from "framer-motion";
void motion;
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, Mail, Github, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full pt-10 pb-16 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="container mx-auto max-w-7xl">
        <Card className="bg-glass gradient-border backdrop-blur-xl">
          <CardContent className="p-6 sm:p-8">
            <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
              <Link to="/" className="flex items-center gap-2">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center"
                >
                  <Sparkles className="w-5 h-5 text-primary-foreground" />
                </motion.div>
                <span className="text-lg font-semibold">Wellness AI</span>
              </Link>

              <div className="flex items-center gap-2 sm:gap-3">
                <Button variant="outline" size="icon" className="rounded-full" aria-label="Email us">
                  <Mail className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full" aria-label="GitHub">
                  <Github className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-full" aria-label="Twitter">
                  <Twitter className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t text-sm text-muted-foreground flex flex-col sm:flex-row items-center justify-between gap-3">
              <p>© {new Date().getFullYear()} Apex Vitality. All rights reserved.</p>
              <div className="flex items-center gap-4">
                <Link to="#" className="hover:underline">Privacy</Link>
                <Link to="#" className="hover:underline">Terms</Link>
                <Link to="#" className="hover:underline">Status</Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </footer>
  );
};

export default Footer;


