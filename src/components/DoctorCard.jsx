
import { Link } from "react-router-dom";
import { Star, Heart, BriefcaseMedical } from "lucide-react";
import useAppStore from "../stores/useAppStore";

function DoctorCard({ doctor }) {
  const addFavorite = useAppStore((state) => state.addFavorite);
  const removeFavorite = useAppStore((state) => state.removeFavorite);

  const isFavorite = useAppStore((state) =>
    state.favorites.some((item) => item.id === doctor.id)
  );

  const toggleFavorite = () => {
    if (isFavorite) {
      removeFavorite(doctor.id);
    } else {
      addFavorite(doctor);
    }
  };

  return (
    <div className="doctor-card">

      <div className="doctor-image-container">
        <img
          src={doctor.image}
          alt={doctor.name}
          className="doctor-image"
        />

        <button
          className={`favorite-button ${isFavorite ? "selected" : ""}`}
          onClick={toggleFavorite}
          aria-label="Toggle favorite"
        >
          <Heart
            size={20}
            fill={isFavorite ? "currentColor" : "none"}
          />
        </button>
      </div>

      <div className="doctor-info">

        <span className="specialty">
          {doctor.specialty}
        </span>

        <h3>{doctor.name}</h3>

        <p className="doctor-description">
          {doctor.description}
        </p>

        <div className="doctor-meta">
          <span>
            <Star size={16} fill="#f5b942" color="#f5b942" />
            {doctor.rating}
          </span>

          <span>
            <BriefcaseMedical size={16} />
            {doctor.experience} years
          </span>
        </div>

        <div className="doctor-actions">

          <Link
            to={`/doctors/${doctor.id}`}
            className="btn btn-outline"
          >
            View Details
          </Link>

          <Link
            to={`/book/${doctor.id}`}
            className="btn btn-primary"
          >
            Book Now
          </Link>

        </div>

      </div>
    </div>
  );
}

export default DoctorCard;