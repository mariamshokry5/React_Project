
import { NavLink } from "react-router-dom";
import { Stethoscope, CalendarDays, UserRound, Home } from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-container">

        <NavLink to="/" className="logo">
          <Stethoscope size={27} />
          <span>MediCare</span>
        </NavLink>

        <nav className="nav-links">
          <NavLink to="/" end>
            <Home size={18} />
            Home
          </NavLink>

          <NavLink to="/appointments">
            <CalendarDays size={18} />
            Appointments
          </NavLink>

          <NavLink to="/profile">
            <UserRound size={18} />
            Profile
          </NavLink>
        </nav>

      </div>
    </header>
  );
}

export default Navbar;