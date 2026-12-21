
import { Stethoscope } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <Stethoscope size={25} />
          <span>MediCare</span>
        </div>

        <p>
          Your health, our priority.
          Book appointments with trusted medical professionals.
        </p>

        <span className="copyright">
          © {new Date().getFullYear()} MediCare. All rights reserved.
        </span>

      </div>
    </footer>
  );
}

export default Footer;