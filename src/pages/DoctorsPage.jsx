import { useEffect, useState } from "react";
import api from "../services/api";
import DoctorCard from "../components/DoctorCard";
import { Search } from "lucide-react";

function DoctorsPage() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [specialty, setSpecialty] = useState("All");

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/doctors");

        setDoctors(response.data);
      } catch (err) {
        setError("Unable to load doctors. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  const specialties = [
    "All",
    ...new Set(doctors.map((doctor) => doctor.specialty))
  ];

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch = doctor.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesSpecialty =
      specialty === "All" || doctor.specialty === specialty;

    return matchesSearch && matchesSpecialty;
  });

  return (
    <div className="page-container">

      <section className="hero">
        <div className="hero-content">

          <span className="hero-tag">
            YOUR HEALTH, OUR PRIORITY
          </span>

          <h1>
            Find the Right Doctor
            <br />
            for Your Health
          </h1>

          <p>
            Discover experienced medical professionals
            and book your appointment easily.
          </p>

          <a href="#doctors" className="btn btn-primary">
            Explore Doctors
          </a>

        </div>
      </section>

      <section className="doctors-section" id="doctors">

        <div className="section-heading">
          <span className="section-tag">OUR SPECIALISTS</span>
          <h2>Find Your Doctor</h2>
          <p>
            Browse our doctors and choose the specialist
            who suits your needs.
          </p>
        </div>

        {/* Search and specialty filters */}
        <div className="search-filters">

          {/* Search input */}
          <div className="search-box">
            <Search size={20} />

            <input
              type="text"
              placeholder="Search by doctor name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Specialty dropdown */}
          <select
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
          >
            {specialties.map((item) => (
              <option key={item} value={item}>
                {item === "All" ? "All Specialties" : item}
              </option>
            ))}
          </select>

        </div>

        {loading && (
          <div className="state-message">
            <div className="loader"></div>
            <p>Loading doctors...</p>
          </div>
        )}

        {error && (
          <div className="state-message error-message">
            <p>{error}</p>
            <button
              className="btn btn-primary"
              onClick={() => window.location.reload()}
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && doctors.length === 0 && (
          <div className="state-message">
            No doctors are currently available.
          </div>
        )}

        {!loading && !error && doctors.length > 0 &&
          filteredDoctors.length === 0 && (
            <div className="state-message">
              No doctors match your search.
              Try another name or specialty.
            </div>
          )
        }

        {!loading && !error && filteredDoctors.length > 0 && (
          <div className="doctors-grid">
            {filteredDoctors.map((doctor) => (
              <DoctorCard
                key={doctor.id}
                doctor={doctor}
              />
            ))}
          </div>
        )}

      </section>

    </div>
  );
}

export default DoctorsPage;