import StudentSidebar from "../../components/student/StudentSidebar";
import { Link } from "react-router-dom";
// Page to show all available exams
function AvailableExams() {
  return (
    <div className="container-fluid">
      <div className="row">
        {/* Sidebar section */}
        <div className="col-md-3 col-lg-2 bg-light min-vh-100 p-3">
          <h4 className="mb-4">Exam Portal</h4>
          <StudentSidebar />
        </div>{" "}
        {/* Sidebar section */}
        {/* Available exams content */}
        <div className="col-md-9 col-lg-10 p-4">
          <h2>Available Exams</h2>
          <p>Check the exams available for you.</p>
          {/* Available exam card */}
          <div className="row mt-4">
            <div className="col-md-6 col-lg-4">
              <div className="card shadow-sm">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <h5 className="card-title">Java Programming</h5>
                    <span className="badge bg-success">Available</span>
                  </div>{" "}
                  {/* Card title and status */}
                  <p className="text-muted">Subject: Java</p>
                  <hr />
                  <p>Exam Date: 30 Dec 2026</p>
                  <p>Duration: 60 Minutes</p>
                  <p>Total Marks: 100</p>
                  <p>Total Questions: 50</p>
                  <Link
                    to="/student/exam-instructions"
                    className="btn btn-primary w-100"
                  >
                    Start Exam
                  </Link>
                </div>{" "}
                {/* card-body */}
              </div>{" "}
              {/* card */}
            </div>{" "}
            {/* col-md-6 col-lg-4 */}
          </div>{" "}
          {/* row mt-4 */}
        </div>{" "}
        {/* Available exams content */}
      </div>{" "}
      {/* row */}
    </div> // {/* container-fluid */}
  );
}

export default AvailableExams;
