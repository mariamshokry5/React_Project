
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";

import api from "../services/api";

function getToday() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function BookAppointmentPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      patientName: "",
      email: "",
      phone: "",
      date: "",
      time: "",
      notes: ""
    }
  });

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const response = await api.get(`/doctors/${id}`);
        setDoctor(response.data);
      } catch (err) {
        setError("Unable to find this doctor.");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctor();
  }, [id]);

  const onSubmit = async (data) => {
    try {
      setSubmitting(true);
      setError("");

      await api.post("/appointments", {
        ...data,
        doctorId: doctor.id,
        doctorName: doctor.name,
        specialty: doctor.specialty,
        doctorImage: doctor.image,
        status: "Confirmed",
        createdAt: new Date().toISOString()
      });

      alert("Your appointment has been booked successfully!");

      navigate("/appointments");

    } catch (err) {
      setError("Booking failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <div className="state-message">Loading doctor...</div>;
  }

  if (!doctor) {
    return (
      <div className="state-message error-message">
        {error || "Doctor not found."}
      </div>
    );
  }

  return (
    <div className="page-container form-page">

      <div className="section-heading">
        <span className="section-tag">BOOK A VISIT</span>
        <h1>Book Your Appointment</h1>
        <p>Complete the form below to schedule your visit.</p>
      </div>

      <div className="booking-doctor">
        <img src={doctor.image} alt={doctor.name} />

        <div>
          <h3>{doctor.name}</h3>
          <p>{doctor.specialty}</p>
        </div>
      </div>

      <form
        className="booking-form"
        onSubmit={handleSubmit(onSubmit)}
      >

        <div className="form-group">
          <label>Patient Name</label>

          <input
            type="text"
            placeholder="Enter your full name"
            {...register("patientName", {
              required: "Patient name is required",
              minLength: {
                value: 3,
                message: "Name must be at least 3 characters"
              }
            })}
          />

          {errors.patientName && (
            <small className="field-error">
              {errors.patientName.message}
            </small>
          )}
        </div>

        <div className="form-group">
          <label>Email Address</label>

          <input
            type="email"
            placeholder="example@email.com"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email address"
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
            type="tel"
            placeholder="Enter your phone number"
            {...register("phone", {
              required: "Phone number is required",
              pattern: {
                value: /^\+?[0-9\s-]{8,15}$/,
                message: "Enter a valid phone number"
              }
            })}
          />

          {errors.phone && (
            <small className="field-error">
              {errors.phone.message}
            </small>
          )}
        </div>

        <div className="form-row">

          <div className="form-group">
            <label>Appointment Date</label>

            <input
              type="date"
              min={getToday()}
              {...register("date", {
                required: "Appointment date is required",
                validate: (value) =>
                  value >= getToday() ||
                  "Date cannot be in the past"
              })}
            />

            {errors.date && (
              <small className="field-error">
                {errors.date.message}
              </small>
            )}
          </div>

          <div className="form-group">
            <label>Appointment Time</label>

            <select
              {...register("time", {
                required: "Please select a time"
              })}
            >
              <option value="">Select a time</option>
              <option value="09:00 AM">09:00 AM</option>
              <option value="10:00 AM">10:00 AM</option>
              <option value="11:00 AM">11:00 AM</option>
              <option value="12:00 PM">12:00 PM</option>
              <option value="01:00 PM">01:00 PM</option>
              <option value="02:00 PM">02:00 PM</option>
              <option value="03:00 PM">03:00 PM</option>
              <option value="04:00 PM">04:00 PM</option>
            </select>

            {errors.time && (
              <small className="field-error">
                {errors.time.message}
              </small>
            )}
          </div>

        </div>

        <div className="form-group">
          <label>Additional Notes (Optional)</label>

          <textarea
            rows="4"
            placeholder="Any additional information..."
            {...register("notes", {
              maxLength: {
                value: 300,
                message: "Maximum 300 characters"
              }
            })}
          />

          {errors.notes && (
            <small className="field-error">
              {errors.notes.message}
            </small>
          )}
        </div>

        {error && (
          <p className="field-error">{error}</p>
        )}

        <button
          type="submit"
          className="btn btn-primary submit-button"
          disabled={submitting}
        >
          {submitting ? "Booking..." : "Confirm Appointment"}
        </button>

      </form>
    </div>
  );
}

export default BookAppointmentPage;