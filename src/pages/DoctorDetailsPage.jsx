
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";
import {
  Star,
  BriefcaseMedical,
  CalendarDays,
  ArrowLeft
} from "lucide-react";

function DoctorDetailsPage() {
  const { id } = useParams();

  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/doctors/${id}`);

        setDoctor(response.data);
      } catch (err) {
        setError("Doctor not found or unable to load information.");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctor();
  }, [id]);

  if (loading) {
    return (
      <div className="state-message">
        <div className="loader"></div>
        Loading doctor information...
      </div>
    );
  }

  if (error || !doctor) {
    return (
      <div className="state-message error-message">
        <h2>Doctor Not Found</h2>
        <p>{error}</p>
        <Link to="/" className="btn btn-primary">
          Back to Doctors
        </Link>
      </div>
    );
  }

  return (
    <div className="page-container details-page">

      <Link to="/" className="back-link">
        <ArrowLeft size={18} />
        Back to Doctors
      </Link>

      <div className="doctor-details-card">

        <div className="details-image">
          <img src={doctor.image} alt={doctor.name} />
        </div>

        <div className="details-content">

          <span className="specialty">
            {doctor.specialty}
          </span>

          <h1>{doctor.name}</h1>

          <p className="details-description">
            {doctor.description}
          </p>

          <div className="details-stats">

            <div>
              <Star color="#f5b942" fill="#f5b942" />
              <span>
                <strong>{doctor.rating}</strong>
                Rating
              </span>
            </div>

            <div>
              <BriefcaseMedical />
              <span>
                <strong>{doctor.experience} years</strong>
                Experience
              </span>
            </div>

          </div>

          <div className="availability">
            <h3>
              <CalendarDays size={20} />
              Available Days
            </h3>

            <div className="day-list">
              {doctor.availableDays.map((day) => (
                <span key={day}>{day}</span>
              ))}
            </div>
          </div>

          <Link
            to={`/book/${doctor.id}`}
            className="btn btn-primary details-book-button"
          >
            Book Appointment
          </Link>

        </div>

      </div>
    </div>
  );
}

export default DoctorDetailsPage;