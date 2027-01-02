
import StudentSidebar from "../../components/student/StudentSidebar";

// Main page for student dashboard
function StudentDashboard() {
  return (
    <div className="container-fluid">
      <div className="row">

        {/* Sidebar section */}
        <div className="col-md-3 col-lg-2 bg-light min-vh-100 p-3">
          <h4 className="mb-4">Exam Portal</h4>
          <StudentSidebar />
        </div>

        {/* Main dashboard content */}
        <div className="col-md-9 col-lg-10 p-4">
          <h2>Student Dashboard</h2>
          <p>Welcome to your dashboard!</p>

          {/* Dashboard summary cards */}
          <div className="row g-3 mt-3">

            {/* Available exams card */}
            <div className="col-md-4">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">Available Exams</h5>
                  <h2>5</h2>
                </div>
              </div>
            </div>

            {/* Attempted exams card */}
            <div className="col-md-4">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">Exams Attempted</h5>
                  <h2>12</h2>
                </div>
              </div>
            </div>

            {/* Published results card */}
            <div className="col-md-4">
              <div className="card shadow-sm">
                <div className="card-body">
                  <h5 className="card-title">Results Published</h5>
                  <h2>8</h2>
                </div>
              </div>
            </div>

          </div>
                 {/* Recent exam activity */}
          <div className="mt-5">
            <h4 className="mb-3">Recent Exam Activity</h4>

            <div className="table-responsive">
              <table className="table table-bordered table-hover">

                {/* Table headings */}
                <thead className="table-light">
                  <tr>
                    <th>Exam Name</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Marks</th>
                  </tr>
                </thead>

                {/* Sample exam records */}
                <tbody>
                  <tr>
                    <td>Java Programming</td>
                    <td>20 Dec 2026</td>
                    <td>
                      <span className="badge bg-success">Completed</span>
                    </td>
                    <td>85/100</td>
                  </tr>

                  <tr>
                    <td>Database Management</td>
                    <td>22 Dec 2026</td>
                    <td>
                      <span className="badge bg-warning text-dark">Pending</span>
                    </td>
                    <td>--</td>
                  </tr>

                  <tr>
                    <td>Web Development</td>
                    <td>24 Dec 2026</td>
                    <td>
                      <span className="badge bg-success">Completed</span>
                    </td>
                    <td>90/100</td>
                  </tr>
                </tbody>

              </table>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default StudentDashboard;
