import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Activity, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
};

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="gradient-hero relative overflow-hidden pt-32 pb-24 px-4">
        <div className="absolute inset-0 overflow-hidden">
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full opacity-10"
              style={{
                width: 200 + i * 80,
                height: 200 + i * 80,
                left: `${10 + i * 15}%`,
                top: `${20 + (i % 3) * 20}%`,
                background: `radial-gradient(circle, hsl(170 70% 45% / 0.3), transparent)`,
              }}
              animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.15, 0.05] }}
              transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}
        </div>

        <div className="container mx-auto text-center relative z-10 max-w-4xl">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={0}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium bg-teal/10 text-teal-glow border border-teal/20 mb-6">
              <Activity className="w-3 h-3" /> Next-Gen Healthcare Infrastructure
            </span>
          </motion.div>

          <motion.h1
            initial="hidden" animate="visible" variants={fadeUp} custom={1}
            className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-secondary-foreground leading-tight mb-6"
          >
            Secure Patient Data with{" "}
            <span className="text-gradient">Hybrid Blockchain</span>
          </motion.h1>

          <motion.p
            initial="hidden" animate="visible" variants={fadeUp} custom={2}
            className="text-lg md:text-xl text-secondary-foreground/70 max-w-2xl mx-auto mb-10"
          >
            BlockMedix combines BlockDAG parallel processing with ZK-Rollup privacy
            to deliver a HIPAA-compliant, patient-controlled health record system.
          </motion.p>

          <motion.div initial="hidden" animate="visible" variants={fadeUp} custom={3} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="gradient-teal text-primary-foreground font-heading font-semibold glow-teal border-0 px-8">
              <Link to="/register">Get Started <ArrowRight className="w-4 h-4 ml-2" /></Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="font-heading border-secondary-foreground/20 text-secondary-foreground hover:bg-secondary-foreground/10">
              <Link to="/login">Demo Login <ChevronRight className="w-4 h-4 ml-1" /></Link>
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial="hidden" animate="visible" variants={fadeUp} custom={4}
            className="grid grid-cols-3 gap-6 mt-16 max-w-lg mx-auto"
          >
            {[
              { value: "1,200+", label: "TPS" },
              { value: "<25ms", label: "Latency" },
              { value: "5.4x", label: "Faster" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl md:text-3xl font-heading font-bold text-teal-glow">{stat.value}</div>
                <div className="text-xs text-secondary-foreground/50 mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4">
        <div className="container mx-auto max-w-2xl text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-4">Ready to Experience the Future of EHR?</h2>
            <p className="text-muted-foreground mb-8">Join BlockMedix and take control of your health data with blockchain-powered security.</p>
            <Button asChild size="lg" className="gradient-teal text-primary-foreground font-heading font-semibold glow-teal border-0 px-10">
              <Link to="/register">Create Account <ArrowRight className="w-4 h-4 ml-2" /></Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
