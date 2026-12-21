
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { Heart, UserRound } from "lucide-react";

import useAppStore from "../stores/useAppStore";
import { Link } from "react-router-dom";

function ProfilePage() {
  const profile = useAppStore((state) => state.profile);
  const favorites = useAppStore((state) => state.favorites);

  const updateProfile = useAppStore(
    (state) => state.updateProfile
  );

  const removeFavorite = useAppStore(
    (state) => state.removeFavorite
  );

  const [message, setMessage] = useState("");

  // useRef: uncontrolled input
  const noteRef = useRef(null);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: profile
  });

  const onSubmit = (data) => {
    updateProfile(data);
    setMessage("Profile updated successfully!");
  };

  const handleNote = () => {
    const value = noteRef.current.value;

    alert(value || "You haven't entered a note.");

    noteRef.current.value = "";
  };

  return (
    <div className="page-container profile-page">

      <div className="section-heading">
        <span className="section-tag">YOUR ACCOUNT</span>
        <h1>My Profile</h1>
        <p>Manage your personal information and favorites.</p>
      </div>

      <section className="profile-card">

        <div className="profile-heading">
          <div className="profile-avatar">
            <UserRound size={35} />
          </div>

          <div>
            <h2>{profile.name}</h2>
            <p>Patient Profile</p>
          </div>
        </div>

        <h3>Personal Information</h3>

        <form
          className="profile-form"
          onSubmit={handleSubmit(onSubmit)}
        >

          <div className="form-group">
            <label>Full Name</label>

            <input
              {...register("name", {
                required: "Name is required",
                minLength: {
                  value: 3,
                  message: "Name must be at least 3 characters"
                }
              })}
            />

            {errors.name && (
              <small className="field-error">
                {errors.name.message}
              </small>
            )}
          </div>

          <div className="form-group">
            <label>Email</label>

            <input
              type="email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email"
                }
              })}
            />

            {errors.email && (
              <small className="field-error">
                {errors.email.message}
              </small>
            )}
          </div>

          <div className="form-group">
            <label>Phone Number</label>

            <input
              {...register("phone", {
                required: "Phone number is required"
              })}
            />

            {errors.phone && (
              <small className="field-error">
                {errors.phone.message}
              </small>
            )}
          </div>

          <button className="btn btn-primary" type="submit">
            Save Profile
          </button>

          {message && (
            <p className="success-message">{message}</p>
          )}

        </form>

      </section>

      <section className="favorites-section">

        <h2>
          <Heart color="#e05268" />
          Favorite Doctors
        </h2>

        {favorites.length === 0 ? (
          <div className="empty-state">
            <p>You haven't added any favorite doctors.</p>
            <Link to="/" className="btn btn-primary">
              Browse Doctors
            </Link>
          </div>
        ) : (
          <div className="favorites-list">

            {favorites.map((doctor) => (
              <div className="favorite-item" key={doctor.id}>

                <img src={doctor.image} alt={doctor.name} />

                <div>
                  <h3>{doctor.name}</h3>
                  <p>{doctor.specialty}</p>

                  <Link to={`/doctors/${doctor.id}`}>
                    View Details
                  </Link>
                </div>

                <button
                  className="btn btn-danger"
                  onClick={() => removeFavorite(doctor.id)}
                >
                  Remove
                </button>

              </div>
            ))}

          </div>
        )}

      </section>

      <section className="profile-card ref-example">

        <h3>Additional Note</h3>

        <p>
          This small example demonstrates an uncontrolled
          input using React useRef.
        </p>

        <input
          ref={noteRef}
          placeholder="Write a temporary note..."
        />

        <button
          className="btn btn-outline"
          onClick={handleNote}
        >
          Read Note
        </button>

      </section>

    </div>
  );
}

export default ProfilePage;