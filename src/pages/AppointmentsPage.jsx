
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import api from "../services/api";
import AppointmentCard from "../components/AppointmentCard";

function getToday() {
  const today = new Date();

  return [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-");
}

function AppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [success, setSuccess] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm();

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/appointments");

      setAppointments(response.data);
    } catch (err) {
      setError("Unable to load appointments.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleEdit = (appointment) => {
    setEditingId(appointment.id);

    reset({
      date: appointment.date,
      time: appointment.time
    });

    setSuccess("");
  };

  const handleUpdate = async (data) => {
    try {
      const appointment = appointments.find(
        (item) => item.id === editingId
      );

      if (!appointment) return;

      await api.put(`/appointments/${editingId}`, {
        ...appointment,
        date: data.date,
        time: data.time
      });

      setEditingId(null);
      setSuccess("Appointment updated successfully!");

      await fetchAppointments();

    } catch (err) {
      setError("Unable to update appointment.");
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmed) return;

    try {
      setError("");

      await api.delete(`/appointments/${id}`);

      setSuccess("Appointment cancelled successfully!");

      await fetchAppointments();

    } catch (err) {
      setError("Unable to cancel appointment.");
    }
  };

  return (
    <div className="page-container appointments-page">

      <div className="section-heading">
        <span className="section-tag">YOUR SCHEDULE</span>
        <h1>My Appointments</h1>
        <p>Manage your upcoming medical appointments.</p>
      </div>

      {success && (
        <div className="success-message">
          {success}
        </div>
      )}

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {loading && (
        <div className="state-message">
          <div className="loader"></div>
          Loading appointments...
        </div>
      )}

      {!loading && !error && appointments.length === 0 && (
        <div className="empty-state">
          <h2>No Appointments Yet</h2>
          <p>You haven't booked any appointments.</p>

          <a href="/" className="btn btn-primary">
            Find a Doctor
          </a>
        </div>
      )}

      {!loading && appointments.length > 0 && (
        <div className="appointments-list">

          {appointments.map((appointment) => (
            <div key={appointment.id}>

              <AppointmentCard
                appointment={appointment}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />

              {editingId === appointment.id && (
                <form
                  className="edit-form"
                  onSubmit={handleSubmit(handleUpdate)}
                >
                  <h3>Reschedule Appointment</h3>

                  <div className="form-row">

                    <div className="form-group">
                      <label>New Date</label>

                      <input
                        type="date"
                        min={getToday()}
                        {...register("date", {
                          required: "Date is required",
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
                      <label>New Time</label>

                      <select
                        {...register("time", {
                          required: "Time is required"
                        })}
                      >
                        <option value="">Select time</option>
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

                  <div className="form-actions">

                    <button
                      type="submit"
                      className="btn btn-primary"
                    >
                      Save Changes
                    </button>

                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={() => {
                        setEditingId(null);
                        reset();
                      }}
                    >
                      Cancel
                    </button>

                  </div>
                </form>
              )}

            </div>
          ))}

        </div>
      )}

    </div>
  );
}

export default AppointmentsPage;