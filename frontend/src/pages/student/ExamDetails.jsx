
import StudentSidebar from "../../components/student/StudentSidebar";
import { Link } from "react-router-dom";

// Page to display complete examination details
function ExamDetails() {
  return (
    <div className="container-fluid">
      <div className="row">
        {/* Sidebar section */}
        <div className="col-md-3 col-lg-2 bg-light min-vh-100 p-3">
          <h4 className="mb-4">Exam Portal</h4>
          <StudentSidebar />
        </div>

        {/* Exam details section */}
        <div className="col-md-9 col-lg-10 p-4">
          <h2>Exam Details</h2>
          <p className="text-muted">
            Review the examination details before starting.
          </p>

          <div className="card shadow-sm mt-4">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between">
                <h4>Database Management</h4>
                <span className="badge bg-success">Available</span>
              </div>

              <hr />

              <p><strong>Subject:</strong> DBMS</p>
              <p><strong>Exam Date:</strong> 10 Jan 2027</p>
              <p><strong>Start Time:</strong> 10:00 AM</p>
              <p><strong>Duration:</strong> 60 Minutes</p>
              <p><strong>Total Marks:</strong> 100</p>
              <p><strong>Total Questions:</strong> 50</p>

              <hr />

              <h5>Exam Instructions</h5>
              <ul>
                <li>Keep your camera enabled during the examination.</li>
                <li>Remain in fullscreen mode.</li>
                <li>Do not use restricted keyboard shortcuts.</li>
                <li>Complete the exam within the given time.</li>
                <li>Submit your answers before the exam ends.</li>
              </ul>

              <div className="d-flex gap-2 mt-4">
                <Link
                  to="/student/exams"
                  className="btn btn-secondary"
                >
                  Back
                </Link>

                <Link
                  to="/student/exam-instructions"
                  className="btn btn-primary"
                >
                  Start Exam
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExamDetails;
