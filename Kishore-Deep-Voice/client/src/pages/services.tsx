import { motion } from "framer-motion";
import { Phone, Calendar, Clock, Users, Filter, HeadphonesIcon } from "lucide-react";

const services = [
  {
    id: 1,
    title: "Missed Call Recovery",
    icon: Phone,
    short: "Instantly answers every incoming call so no customer is ever lost.",
    details: [
      "Books appointments, collects details, and routes urgent calls.",
      "Reduces front-desk workload by handling 70–90% of routine calls."
    ]
  },
  {
    id: 2,
    title: "No-Show Reduction",
    icon: Calendar,
    short: "Automated reminders and confirmations cut no-shows dramatically.",
    details: [
      "Reduce No shows by 80% with automated follow ups through SMS, Email and voice.",
      "AI follows up missed appointments and reschedules them instantly."
    ]
  },
  {
    id: 3,
    title: "After-Hours Triage",
    icon: Clock,
    short: "Handles all calls when the business is closed — nights, weekends, holidays.",
    details: [
      "Converts late-night shoppers into next-day appointments.",
      "Ensures 24/7 availability without hiring extra staff."
    ]
  },
  {
    id: 4,
    title: "Reactivation",
    icon: Users,
    short: "Automatically reaches out to inactive patients/Clients/Leads with personalized calls.",
    details: [
      "Warms up cold leads and brings them back into the booking pipeline.",
      "Fills your schedule by reviving dormant revenue opportunities."
    ]
  },
  {
    id: 5,
    title: "Lead Qualification",
    icon: Filter,
    short: "AI instantly qualifies callers by collecting key details (needs, budget, timeline).",
    details: [
      "Filters out low-quality leads and routes only ready buyers to your team.",
      "Speeds up response time, increasing conversions and booked appointments."
    ]
  },
  {
    id: 6,
    title: "24/7 Customer Service",
    icon: HeadphonesIcon,
    short: "Answers every question instantly — services, pricing, hours, insurance, FAQs.",
    details: [
      "Provides consistent, accurate information without long wait times.",
      "Improves customer satisfaction while reducing front-desk workload."
    ]
  }
];

export default function Services() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="container mx-auto max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl font-display font-bold text-white mb-6">Our Services</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive AI voice capabilities to modernize your business communication.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group p-8 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/[0.07] transition-all hover:border-primary/30"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <service.icon className="w-7 h-7 text-primary" />
              </div>
              
              <h2 className="text-2xl font-display font-bold text-white mb-4">{service.title}</h2>
              <p className="text-lg text-white/90 mb-6 font-medium">{service.short}</p>
              
              <ul className="space-y-3">
                {service.details.map((detail, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-muted-foreground text-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                    {detail}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
