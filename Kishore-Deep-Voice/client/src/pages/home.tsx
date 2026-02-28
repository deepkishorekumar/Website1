import { motion } from "framer-motion";
import { ArrowRight, Phone, Clock, Users, CheckCircle2, BarChart3, Shield, Zap, Activity, Building2, Landmark, Hammer, Home as HomeIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Card } from "@/components/ui/card";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function Home() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 px-6 overflow-hidden">
        <div className="container mx-auto max-w-6xl relative z-10">
          <motion.div 
            variants={container}
            initial="hidden"
            animate="show"
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div variants={item} className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 text-xs font-mono uppercase tracking-wider text-primary bg-primary/10 rounded-full border border-primary/20">
              <Zap className="w-3 h-3 fill-current" />
              AI-Powered Voice Technology
            </motion.div>
            
            <motion.h1 variants={item} className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight tracking-tight">
              Next-Gen <span className="text-white/90">Voice Intelligence</span>
            </motion.h1>
            
            <motion.p variants={item} className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed font-light">
              Where advanced voice automation meets real-world business performance
            </motion.p>
            
            <motion.div variants={item} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="https://cal.com/kishore-kumar-lvsjo9/my-lead-appointment" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <Button size="lg" className="bg-white text-black hover:bg-white/90 h-12 px-8 text-base font-semibold w-full">
                  Book a Call
                </Button>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Integration Partners */}
      <section className="py-12 border-y border-white/5 bg-white/[0.02]">
        <div className="container mx-auto px-6 text-center">
          <p className="text-sm text-muted-foreground mb-8 font-mono uppercase tracking-widest">Integration Partners</p>
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6 opacity-90">
            {[
              "OpenAI", "ElevenLabs", "Twilio", "Deepgram", "LiveKit", "Pipecat", "Cartesia", "Anthropic"
            ].map((partner) => (
               <div key={partner} className="flex items-center justify-center group cursor-default bg-white/5 px-6 py-2.5 rounded-full border border-white/10 hover:border-white/30 transition-all backdrop-blur-sm shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]">
                 <span className="text-sm font-medium text-white/80 group-hover:text-white transition-colors tracking-wide">{partner}</span>
               </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="py-12 border-b border-white/5 bg-black/20 backdrop-blur-sm">
        <div className="container mx-auto px-6 text-center">
          <p className="text-sm text-muted-foreground mb-8 font-mono uppercase tracking-widest">Trusted By</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {["Funded Next", "Riverside Spine", "Kyle Parkway Dentistry", "Ascendia AI", "Westington Dental"].map((brand) => (
              <span key={brand} className="text-lg md:text-xl font-display font-bold text-white/60 hover:text-white transition-colors cursor-default">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-24 px-6 bg-gradient-to-b from-transparent to-black/20">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">Industries We Serve</h2>
            <p className="text-muted-foreground">Tailored AI solutions for specialized sectors.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { 
                name: "Healthcare", 
                icon: Activity,
                points: ["Missed Call Recovery", "Patient Reactivation", "Insurance Verification"]
              },
              { 
                name: "Finance", 
                icon: Landmark,
                points: ["Loan Qualification", "Payment Reminders", "Fraud Alerts"]
              },
              { 
                name: "Recruitment", 
                icon: Building2,
                points: ["Candidate Screening", "Interview Scheduling", "Automated Confirmations"]
              },
              { 
                name: "Home Services", 
                icon: Hammer,
                points: ["Missed Call Handling", "Appointment Booking", "Quote Follow-ups"]
              },
            ].map((industry, i) => (
              <Card key={i} className="glass-panel border-white/5 bg-white/5 hover:bg-white/10 transition-all p-6 flex flex-col h-full group hover:-translate-y-1 duration-300">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <industry.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{industry.name}</h3>
                <ul className="space-y-2 mb-6 flex-grow">
                  {industry.points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="w-1 h-1 rounded-full bg-primary mt-2 shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
                <Link href="/industries">
                  <a className="text-xs font-mono text-primary flex items-center gap-2 group-hover:translate-x-1 transition-transform mt-auto pt-4 border-t border-white/5">
                    MORE <ArrowRight className="w-3 h-3" />
                  </a>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-6 relative border-t border-white/5">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">Our Services</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">Intelligent voice solutions designed to capture every opportunity.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { 
                title: "Missed Call Recovery", 
                icon: Phone,
                points: ["Instant 24/7 Response", "Appointment Booking", "Route Urgent Calls"]
              },
              { 
                title: "No-Show Reduction", 
                icon: CalendarIcon,
                points: ["Automated Reminders", "80% Reduction Rate", "Instant Rescheduling"]
              },
              { 
                title: "After-Hours Triage", 
                icon: Clock,
                points: ["Nights & Weekends", "Capture Late Leads", "Next-Day Booking"]
              },
              { 
                title: "Reactivation", 
                icon: Users,
                points: ["Re-engage Inactive Leads", "Personalized Calls", "Revive Revenue"]
              },
              { 
                title: "Lead Qualification", 
                icon: BarChart3,
                points: ["Filter Low Quality", "Collect Key Details", "Route Ready Buyers"]
              },
              { 
                title: "24/7 Support", 
                icon: Shield,
                points: ["Instant Answers", "Zero Wait Times", "FAQ Handling"]
              },
            ].map((service, i) => (
              <Card key={i} className="glass-panel border-white/5 bg-white/5 hover:bg-white/10 transition-all p-6 flex flex-col h-full group hover:-translate-y-1 duration-300">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{service.title}</h3>
                <ul className="space-y-2 mb-6 flex-grow">
                  {service.points.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="w-1 h-1 rounded-full bg-primary mt-2 shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
                <Link href="/services">
                  <a className="text-xs font-mono text-primary flex items-center gap-2 group-hover:translate-x-1 transition-transform mt-auto pt-4 border-t border-white/5">
                    MORE <ArrowRight className="w-3 h-3" />
                  </a>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 -z-10"></div>
        <div className="container mx-auto max-w-3xl text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-8">Ready to automate your voice operations?</h2>
          <p className="text-xl text-muted-foreground mb-10">
            Book a call today and see how our AI agents can transform your business efficiency.
          </p>
          <a href="https://cal.com/kishore-kumar-lvsjo9/my-lead-appointment" target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="bg-primary text-background hover:bg-primary/90 h-14 px-10 text-lg font-bold rounded-full shadow-[0_0_40px_-10px_rgba(6,182,212,0.5)] hover:shadow-[0_0_60px_-10px_rgba(6,182,212,0.6)] transition-all">
              Book a Strategy Call
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
}

function CalendarIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
      <line x1="16" x2="16" y1="2" y2="6" />
      <line x1="8" x2="8" y1="2" y2="6" />
      <line x1="3" x2="21" y1="10" y2="10" />
    </svg>
  )
}
