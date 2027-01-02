import { NavLink } from "react-router-dom";

// Displays navigation links for different sections of the Student Dashboard.
function StudentSidebar() {
  return (
    <div className="list-group">
      {/* Opens the main Student Dashboard page. */}
      <NavLink
        to="/student/dashboard"
        className={({ isActive }) =>
          `list-group-item list-group-item-action ${isActive ? "active" : ""}`
        }
      >
        Dashboard
      </NavLink>

      {/* Shows exams that are currently available to the student. */}
      <NavLink
        to="/student/exams"
        className={({ isActive }) =>
          `list-group-item list-group-item-action ${isActive ? "active" : ""}`
        }
      >
        Available Exams
      </NavLink>
       {/* Shows upcoming exams */}
      <NavLink to="/student/upcoming-exams" 
      className={({ isActive }) =>
          `list-group-item list-group-item-action ${isActive ? "active" : ""}`
        }
      >
        Upcoming Exams
      </NavLink>

      {/* Shows exams previously attempted by the student. */}
      <NavLink
        to="/student/history"
        className={({ isActive }) =>
          `list-group-item list-group-item-action ${isActive ? "active" : ""}`
        }
      >
        Exam History
      </NavLink>

      {/* Displays results of completed exams. */}
      <NavLink
        to="/student/results"
        className={({ isActive }) =>
          `list-group-item list-group-item-action ${isActive ? "active" : ""}`
        }
      >
        Results
      </NavLink>

      {/* Opens the student's personal profile section. */}
      <NavLink
        to="/student/profile"
        className={({ isActive }) =>
          `list-group-item list-group-item-action ${isActive ? "active" : ""}`
        }
      >
        My Profile
      </NavLink>
    </div>
  );
}

export default StudentSidebar;
