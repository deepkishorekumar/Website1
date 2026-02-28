import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Mail, Phone, Calendar, CheckCircle, Linkedin } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  company: z.string().min(2, "Company name is required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export default function Contact() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const subject = `New Inquiry from ${values.name} - ${values.company}`;
    const body = `Name: ${values.name}\nEmail: ${values.email}\nCompany: ${values.company}\n\nMessage:\n${values.message}`;
    
    window.location.href = `mailto:deeepdata@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    toast({
      title: "Opening Email Client",
      description: "Your message is being drafted to deeepdata@gmail.com",
    });
    console.log(values);
    form.reset();
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid lg:grid-cols-2 gap-16"
        >
          <div>
            <h1 className="text-5xl font-display font-bold text-white mb-6">Get in touch</h1>
            <p className="text-xl text-muted-foreground mb-10">
              Ready to transform your communication? Schedule a demo or ask us anything about our AI voice agents.
            </p>

            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Email Us</h3>
                  <p className="text-muted-foreground">kishore@deepvoice.pro</p>
                  <a href="https://www.linkedin.com/company/110182376/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-primary mt-2 hover:text-primary/80 transition-colors">
                    <Linkedin className="w-4 h-4" />
                    Connect on LinkedIn
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Call Us</h3>
                  <p className="text-muted-foreground">+1 (318) 310 5849</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Book a Demo</h3>
                  <p className="text-muted-foreground">See our AI agents in action.</p>
                  <a href="https://cal.com/kishore-kumar-lvsjo9/my-lead-appointment" target="_blank" rel="noopener noreferrer">
                    <Button variant="link" className="px-0 text-primary font-semibold">
                      Schedule now &rarr;
                    </Button>
                  </a>
                </div>
              </div>
            </div>
            
            <div className="p-6 rounded-2xl border border-primary/20 bg-primary/5">
               <h4 className="font-bold text-white mb-4 flex items-center gap-2">
                 <CheckCircle className="w-5 h-5 text-primary" />
                 Why choose Deep Voice?
               </h4>
               <ul className="space-y-2 text-sm text-muted-foreground">
                 <li>• 24/7 Availability with zero downtime</li>
                 <li>• Seamless integration with your existing stack</li>
                 <li>• Custom-trained AI models for your industry</li>
               </ul>
            </div>
          </div>

          <Card className="p-8 bg-white/5 border-white/10 backdrop-blur-sm">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John Doe" {...field} className="bg-black/20 border-white/10 text-white placeholder:text-white/30" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">Email</FormLabel>
                      <FormControl>
                        <Input placeholder="john@company.com" {...field} className="bg-black/20 border-white/10 text-white placeholder:text-white/30" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="company"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">Company</FormLabel>
                      <FormControl>
                        <Input placeholder="Acme Inc." {...field} className="bg-black/20 border-white/10 text-white placeholder:text-white/30" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white">Message</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Tell us about your needs..." {...field} className="bg-black/20 border-white/10 text-white placeholder:text-white/30 min-h-[120px]" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full bg-primary text-background hover:bg-primary/90 font-bold h-12">
                  Send Message
                </Button>
              </form>
            </Form>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
