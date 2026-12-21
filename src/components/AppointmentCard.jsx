
import { CalendarDays, Clock, UserRound, Trash2, Pencil } from "lucide-react";

function AppointmentCard({ appointment, onEdit, onDelete }) {
  return (
    <div className="appointment-card">

      <div className="appointment-header">
        <div>
          <span className="appointment-label">
            Appointment
          </span>

          <h3>{appointment.doctorName}</h3>
          <p>{appointment.specialty}</p>
        </div>

        <span className={`status-badge ${appointment.status.toLowerCase()}`}>
          {appointment.status}
        </span>
      </div>

      <div className="appointment-details">

        <p>
          <UserRound size={17} />
          {appointment.patientName}
        </p>

        <p>
          <CalendarDays size={17} />
          {appointment.date}
        </p>

        <p>
          <Clock size={17} />
          {appointment.time}
        </p>

      </div>

      <div className="appointment-actions">

        <button
          className="btn btn-outline"
          onClick={() => onEdit(appointment)}
        >
          <Pencil size={16} />
          Reschedule
        </button>

        <button
          className="btn btn-danger"
          onClick={() => onDelete(appointment.id)}
        >
          <Trash2 size={16} />
          Cancel
        </button>

      </div>

    </div>
  );
}

export default AppointmentCard;