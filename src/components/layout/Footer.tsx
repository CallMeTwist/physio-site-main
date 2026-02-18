import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background">
      <div className="container-width mx-auto section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-serif font-bold text-lg">R</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-semibold">Restore</span>
                <span className="text-xs opacity-70 -mt-1">Physiotherapy</span>
              </div>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">
              Dedicated to helping you move better, feel stronger, and live without pain. 
              Your journey to recovery starts here.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {["Home", "About", "Services", "Blog", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                    className="text-sm opacity-80 hover:opacity-100 transition-opacity"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-3">
              {[
                "Orthopedic Rehabilitation",
                "Sports Injury Treatment",
                "Post-Surgery Recovery",
                "Manual Therapy",
                "Exercise Programs",
              ].map((item) => (
                <li key={item}>
                  <Link
                    to="/services"
                    className="text-sm opacity-80 hover:opacity-100 transition-opacity"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 mt-0.5 opacity-70 flex-shrink-0" />
                <span className="text-sm opacity-80">
                  123 Wellness Street<br />
                  Health City, HC 12345
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 opacity-70 flex-shrink-0" />
                <a href="tel:+1234567890" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                  (123) 456-7890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 opacity-70 flex-shrink-0" />
                <a href="mailto:info@restorephysio.com" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                  info@restorephysio.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 mt-0.5 opacity-70 flex-shrink-0" />
                <span className="text-sm opacity-80">
                  Mon - Fri: 8am - 7pm<br />
                  Sat: 9am - 2pm
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-background/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm opacity-70">
              © {new Date().getFullYear()} Restore Physiotherapy. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link to="/privacy" className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
