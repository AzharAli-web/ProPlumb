import Link from "next/link";
import { Wrench, Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Brand Info */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <div className="bg-primary p-2 rounded-xl text-primary-foreground">
                <Wrench size={24} />
              </div>
              <span className="text-xl font-bold tracking-tight text-background">ProPlumb</span>
            </Link>
            <p className="text-background/70 text-sm max-w-sm mt-2">
              Premium plumbing services for residential and commercial properties. Available 24/7 for emergency repairs.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h3 className="font-semibold text-lg text-background">Quick Links</h3>
            <ul className="flex flex-col gap-2">
              <li>
                <Link href="/services" className="text-background/70 hover:text-primary transition-colors text-sm">Services</Link>
              </li>
              <li>
                <Link href="/about" className="text-background/70 hover:text-primary transition-colors text-sm">About Us</Link>
              </li>
              <li>
                <Link href="/#testimonials" className="text-background/70 hover:text-primary transition-colors text-sm">Testimonials</Link>
              </li>
              <li>
                <Link href="/contact" className="text-background/70 hover:text-primary transition-colors text-sm">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="flex flex-col gap-4">
            <h3 className="font-semibold text-lg text-background">Contact Us</h3>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-3 text-background/70 text-sm">
                <Phone size={18} className="text-primary shrink-0 mt-0.5" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-3 text-background/70 text-sm">
                <Mail size={18} className="text-primary shrink-0 mt-0.5" />
                <span>info@proplumb.com</span>
              </li>
              <li className="flex items-start gap-3 text-background/70 text-sm">
                <MapPin size={18} className="text-primary shrink-0 mt-0.5" />
                <span>123 Plumber Street, Cityville, State 12345</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-background/50 text-sm text-center md:text-left">
            &copy; {currentYear} ProPlumb. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="text-background/50 hover:text-primary transition-colors text-sm">
              Privacy Policy
            </Link>
            <Link href="#" className="text-background/50 hover:text-primary transition-colors text-sm">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
