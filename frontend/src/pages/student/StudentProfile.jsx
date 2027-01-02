import StudentSidebar from "../../components/student/StudentSidebar";
// Page to show student's profile details
function StudentProfile() {
  return (
   <div className="container-fluid">
  <div className="row">

    {/* Sidebar section */}
    <div className="col-md-3 col-lg-2 bg-light min-vh-100 p-3">
      <h4 className="mb-4">Exam Portal</h4>
      <StudentSidebar />
    </div> {/* Sidebar section */}

    {/* Profile content */}
    <div className="col-md-9 col-lg-10 p-4">
      <h2>My Profile</h2>
      <p>View and manage your personal information.</p>
      {/* Student profile details */}
<div className="card shadow-sm mt-4">
  <div className="card-header bg-light">
    <h5 className="mb-0">Personal Information</h5>
  </div>

  <div className="card-body">
    <div className="row g-3">

      <div className="col-md-6">
        <label className="form-label">Full Name</label>
        <input
          type="text"
          className="form-control"
          value="Student Name"
          readOnly
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Email Address</label>
        <input
          type="email"
          className="form-control"
          value="student@example.com"
          readOnly
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Student ID</label>
        <input
          type="text"
          className="form-control"
          value="STU001"
          readOnly
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Course</label>
        <input
          type="text"
          className="form-control"
          value="PG-DAC"
          readOnly
        />
      </div>

      <div className="col-md-6">
        <label className="form-label">Account Status</label>
        <div>
          <span className="badge bg-success">Active</span>
        </div>
      </div>

    </div>
  </div>
</div>
    </div> {/* Profile content */}

  </div> {/* row */}
</div> //{/* container-fluid */}
  );
}

export default StudentProfile;