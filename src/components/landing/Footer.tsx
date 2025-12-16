import { CheckSquare } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container-custom py-12 md:py-16">

        {/* Main footer content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div>
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
                <CheckSquare className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">
                Task<span className="text-primary">Flow</span>
              </span>
            </a>

            <p className="text-primary-foreground/60 text-sm max-w-xs">
              Simple task management for individuals and small teams.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-sm font-semibold mb-4" id="footer-title">Product</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="footer-link" id="footer-itms">Features</a></li>
              <li><a href="#" className="footer-link" id="footer-itms">How it works</a></li>
              <li><a href="#" className="footer-link" id="footer-itms">Pricing</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold mb-4" id="footer-title">Company</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="footer-link" id="footer-itms">About</a></li>
              <li><a href="#" className="footer-link" id="footer-itms">Contact</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold mb-4" id="footer-title">Legal</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="footer-link" id="footer-itms">Privacy Policy</a></li>
              <li><a href="#" className="footer-link" id="footer-itms">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-primary-foreground/10 mb-6" />

        {/* Bottom section */}
        <div id="copy-right" className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-primary-foreground/50">
          <span>
            © {currentYear} TaskFlow. All rights reserved.
          </span>

          <span>
            Built as a learning project, focused on simplicity.
          </span>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
