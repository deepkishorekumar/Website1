import { Linkedin, Mail, Phone } from "lucide-react";
import { Link } from "wouter";
import logo from "@assets/Gemini_Generated_Image_wd4qzywd4qzywd4q_1764323349511.png";

export function Footer() {
  return (
    <footer className="bg-black/20 border-t border-white/5 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link href="/">
              <a className="flex items-center gap-3 mb-6">
                <img src={logo} alt="Logo" className="w-10 h-10 object-contain rounded-full bg-white p-1" />
                <span className="font-display font-bold text-xl text-white">
                  Deep <span className="text-primary">Voice</span>
                </span>
              </a>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Next-generation AI voice intelligence platform transforming how businesses handle communication.
            </p>
            <div className="flex gap-4">
              <a href="https://www.linkedin.com/company/110182376/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white mb-6">Solutions</h4>
            <ul className="space-y-4">
              <li><Link href="/services"><a className="text-sm text-muted-foreground hover:text-primary transition-colors">Missed Call Recovery</a></Link></li>
              <li><Link href="/services"><a className="text-sm text-muted-foreground hover:text-primary transition-colors">After-Hours Triage</a></Link></li>
              <li><Link href="/services"><a className="text-sm text-muted-foreground hover:text-primary transition-colors">Patient Reactivation</a></Link></li>
              <li><Link href="/services"><a className="text-sm text-muted-foreground hover:text-primary transition-colors">Lead Qualification</a></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white mb-6">Industries</h4>
            <ul className="space-y-4">
              <li><Link href="/industries"><a className="text-sm text-muted-foreground hover:text-primary transition-colors">Healthcare</a></Link></li>
              <li><Link href="/industries"><a className="text-sm text-muted-foreground hover:text-primary transition-colors">Finance</a></Link></li>
              <li><Link href="/industries"><a className="text-sm text-muted-foreground hover:text-primary transition-colors">Real Estate</a></Link></li>
              <li><Link href="/industries"><a className="text-sm text-muted-foreground hover:text-primary transition-colors">Home Services</a></Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-white mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="w-4 h-4 text-primary" />
                kishore@deepvoice.pro
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 text-primary" />
                +1 (318) 310 5849
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Deep Voice. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-xs text-muted-foreground hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-xs text-muted-foreground hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
