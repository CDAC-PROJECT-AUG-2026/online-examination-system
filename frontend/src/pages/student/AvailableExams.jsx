
import { useEffect, useState } from "react";
import StudentSidebar from "../../components/student/StudentSidebar";
import { Link } from "react-router-dom";

// Page to show all available exams
function AvailableExams() {
  // Store the current time
  const [currentTime, setCurrentTime] = useState(new Date());

  // Exam scheduled start time
const examStartTime = new Date(2027, 0, 2, 23, 5);

  // Exam duration in minutes
  const examDuration = 60;

  // Calculate exam end time
  const examEndTime = new Date(
    examStartTime.getTime() + examDuration * 60 * 1000
  );

  // Update current time every 30 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 30000);

    return () => clearInterval(timer);
  }, []);

  // Check whether exam is currently available
  const isAvailable =
    currentTime >= examStartTime && currentTime <= examEndTime;

  return (
    <div className="container-fluid">
      <div className="row">
        {/* Sidebar section */}
        <div className="col-md-3 col-lg-2 bg-light min-vh-100 p-3">
          <h4 className="mb-4">Exam Portal</h4>
          <StudentSidebar />
        </div>

        {/* Available exams content */}
        <div className="col-md-9 col-lg-10 p-4">
          <h2>Available Exams</h2>
          <p>Check the exams available for you.</p>

          <div className="row mt-4">
            {/* Show exam only during its scheduled time */}
            {isAvailable && (
              <div className="col-md-6 col-lg-4">
                <div className="card shadow-sm">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center">
                      <h5 className="card-title">Database Management</h5>
                      <span className="badge bg-success">Available</span>
                    </div>

                    <p className="text-muted">Subject: DBMS</p>
                    <hr />

                    <p>Exam Date: 10 Jan 2027</p>
                    <p>Start Time: 10:00 AM</p>
                    <p>Duration: 60 Minutes</p>
                    <p>Total Marks: 100</p>

                    <Link
                      to="/student/exam-details"
                      className="btn btn-primary w-100"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Display message when no exam is available */}
          {!isAvailable && (
            <p className="text-muted mt-4">
              No exams are currently available.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default AvailableExams;
