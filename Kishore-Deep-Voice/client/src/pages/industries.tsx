import { motion } from "framer-motion";
import { Check, Building2, Stethoscope, Landmark, Hammer, Home as HomeIcon, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";

const industries = [
  {
    id: "healthcare",
    title: "Healthcare",
    icon: Stethoscope,
    description: "Streamline patient communication and administrative tasks.",
    features: [
      { title: "Missed Call", desc: "AI voice agents answer every call instantly, ensuring zero missed opportunities while your staff focuses on in-office patients" },
      { title: "No-Shows", desc: "Reduce missed appointments by up to 80% with automated SMS, Email and voice call reminders sent at optimal times" },
      { title: "After Hour Losses", desc: "Convert after-hours calls into booked appointments instead of losing patients to competitors who answer first" },
      { title: "Patient Reactivation", desc: "Re-engage inactive patients with personalized outreach for overdue checkups, screenings, and follow-up care" },
      { title: "Insurance", desc: "Streamline verification and eligibility checks with automated callbacks for missing insurance information" },
      { title: "Billing", desc: "Reduce outstanding balances with courteous payment reminders and flexible payment plan coordination" },
      { title: "Documentation", desc: "Ensure complete patient records with automated follow-ups for missing forms, consent documents, and medical history" }
    ]
  },
  {
    id: "finance",
    title: "Finance",
    icon: Landmark,
    description: "Secure, compliant, and efficient financial communication.",
    features: [
      { title: "Loan Qualification", desc: "Capture and qualify loan or investment inquiries instantly, even after hours" },
      { title: "Payment Reminders", desc: "Automated courtesy reminders for upcoming payments and due dates" },
      { title: "Fraud Alerts", desc: "Immediate callback service for suspicious activity notifications requiring verification" }
    ]
  },
  {
    id: "recruitment",
    title: "Recruitment",
    icon: Building2,
    description: "Accelerate hiring with automated candidate screening.",
    features: [
      { title: "Candidate Screening", desc: "Initial phone screens and availability checks for potential candidates" },
      { title: "Interview Scheduling", desc: "AI auto-books time with recruiters" },
      { title: "Interview Confirmations", desc: "Automated reminders and confirmations to reduce candidate no-shows" }
    ]
  },
  {
    id: "home-services",
    title: "Home Services",
    icon: Hammer,
    description: "Never miss a service request, even when on the job.",
    subtitle: "HVAC, Plumbing, Roofing",
    features: [
      { title: "Missed calls", desc: "AI voice agents answer every call instantly, ensuring no emergency service request goes unanswered while your team is out on jobs" },
      { title: "Appointment Scheduling", desc: "Book service calls and provide arrival time windows automatically" },
      { title: "Follow-up & Estimates", desc: "Automated callbacks for quote requests and post-service satisfaction checks" },
      { title: "Seasonal Reminders", desc: "Proactive outreach for maintenance appointments and seasonal tune-ups" }
    ]
  },
  {
    id: "insurance",
    title: "Insurance",
    icon: ShieldCheck,
    description: "Faster claims processing and policy management.",
    features: [
      { title: "Instant Coverage & Eligibility", desc: "Patients get immediate answers on what their plan covers—no waiting, no drop-offs" },
      { title: "Claims Status & Updates", desc: "Patients can ask about claim progress, payouts, or issues and get fast, accurate replies" },
      { title: "Quote Follow-ups", desc: "Instant callback to leads requesting quotes, capturing opportunities before they shop competitors" },
      { title: "Policy Renewal Reminders", desc: "Automated outreach before policy expiration to ensure continuous coverage and prevent lapses" }
    ]
  },
  {
    id: "real-estate",
    title: "Real Estate",
    icon: HomeIcon,
    description: "Capture leads and schedule viewings 24/7.",
    features: [
      { title: "Property Inquiry Management", desc: "Answer availability, price, and tour details instantly" },
      { title: "Lead Qualification", desc: "Gather budget, timeline, location, financing status" },
      { title: "Showing Coordination", desc: "Schedule property viewings and send confirmation reminders to prospects" }
    ]
  },
  {
    id: "beauty",
    title: "Beauty & Wellness",
    icon: Sparkles,
    description: "Keep your calendar full and clients happy.",
    subtitle: "Salons, Spas",
    features: [
      { title: "Missed Calls", desc: "AI voice agents answer every call instantly, ensuring no booking opportunity is lost while your staff focuses on clients" },
      { title: "No-Show Reduction", desc: "SMS, Email and call reminders to minimize missed appointments and lost revenue" },
      { title: "Membership Renewals", desc: "Automated reminders for package expiration and membership renewal offers" },
      { title: "Appointment Booking", desc: "24/7 booking system for haircuts, massages, and beauty treatments" }
    ]
  }
];

function ShieldCheck(props: any) {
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
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    )
  }

export default function Industries() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl font-display font-bold text-white mb-6">Industries</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Tailored voice AI solutions for high-touch industries where communication is critical.
          </p>
        </motion.div>

        <div className="space-y-24">
          {industries.map((industry, i) => (
            <motion.div 
              key={industry.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-6">
                <div className="p-3 rounded-xl bg-primary/10 text-primary">
                  <industry.icon className="w-8 h-8" />
                </div>
                <div>
                    <h2 className="text-3xl font-display font-bold text-white">{industry.title}</h2>
                    {industry.subtitle && <span className="text-sm text-muted-foreground font-mono">{industry.subtitle}</span>}
                </div>
              </div>
              
              <p className="text-lg text-white/80 mb-8">{industry.description}</p>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {industry.features.map((feature, idx) => (
                  <Card key={idx} className="p-6 bg-white/5 border-white/10 hover:bg-white/10 transition-colors">
                    <h3 className="text-lg font-bold text-primary mb-3 flex items-start gap-2">
                        <Check className="w-5 h-5 mt-0.5 shrink-0 opacity-50" />
                        {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
                  </Card>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
