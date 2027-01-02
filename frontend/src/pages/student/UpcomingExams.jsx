
import { useEffect, useState } from "react";
import StudentSidebar from "../../components/student/StudentSidebar";

// Page to display upcoming examinations
function UpcomingExams() {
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

  // Determine exam availability
  const examStatus =
    currentTime < examStartTime
      ? "Upcoming"
      : currentTime <= examEndTime
        ? "Available"
        : "Expired";

  return (
    <div className="container-fluid">
      <div className="row">
        {/* Sidebar section */}
        <div className="col-md-3 col-lg-2 bg-light min-vh-100 p-3">
          <h4 className="mb-4">Exam Portal</h4>
          <StudentSidebar />
        </div>

        {/* Upcoming exams section */}
        <div className="col-md-9 col-lg-10 p-4">
          <h2>Upcoming Exams</h2>
          <p className="text-muted">
            Check the exams scheduled for you.
          </p>

          <div className="row mt-4">
            {/* Show exam only when its status is Upcoming */}
            {examStatus === "Upcoming" && (
              <div className="col-md-6 col-lg-4">
                <div className="card shadow-sm">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-center">
                      <h5 className="card-title">Database Management</h5>

                      <span className="badge bg-warning text-dark">
                        Upcoming
                      </span>
                    </div>

                    <hr />

                    <p><strong>Subject:</strong> DBMS</p>
                    <p><strong>Exam Date:</strong> 10 Jan 2027</p>
                    <p><strong>Start Time:</strong> 10:00 AM</p>
                    <p><strong>Duration:</strong> 60 Minutes</p>
                    <p><strong>Total Marks:</strong> 100</p>

                    {/* Exam cannot be started before its scheduled time */}
                    <button className="btn btn-secondary w-100" disabled>
                      Not Available Yet
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default UpcomingExams;
