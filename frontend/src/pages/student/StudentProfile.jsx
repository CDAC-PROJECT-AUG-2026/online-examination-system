import { useState } from "react";
import StudentSidebar from "../../components/student/StudentSidebar";
// Page to show student's profile details
function StudentProfile() {
  // Store student profile information
  const [name, setName] = useState("Student Name");
  const [email, setEmail] = useState("student@example.com");
  // Store the last saved profile information
  const [savedName, setSavedName] = useState("Student Name");
  const [savedEmail, setSavedEmail] = useState("student@example.com");
  // Store password fields
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Track whether profile editing is enabled
  const [isEditing, setIsEditing] = useState(false);
  // Validate password fields before submitting
  const handlePasswordChange = () => {
    if (!currentPassword || !newPassword || !confirmPassword) {
      alert("Please fill all password fields.");
      return;
    }

    if (newPassword.length < 8) {
      alert("New password must contain at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("New password and confirm password do not match.");
      return;
    }

    alert("Password validation successful. Backend integration is pending.");

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };
  return (
    <div className="container-fluid">
      <div className="row">
        {/* Sidebar section */}
        <div className="col-md-3 col-lg-2 bg-light min-vh-100 p-3">
          <h4 className="mb-4">Exam Portal</h4>
          <StudentSidebar />
        </div>{" "}
        {/* Sidebar section */}
        {/* Profile content */}
        <div className="col-md-9 col-lg-10 p-4">
          <h2>My Profile</h2>
          <p>View and manage your personal information.</p>
          {/* Student profile details */}
          <div className="card shadow-sm mt-4">
            <div className="card-header bg-light d-flex justify-content-between align-items-center">
              <h5 className="mb-0">Personal Information</h5>

              {!isEditing ? (
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => setIsEditing(true)}
                >
                  Edit Profile
                </button>
              ) : (
                <>
                  <button
                    className="btn btn-success btn-sm me-2"
                    onClick={() => {
                      setSavedName(name);
                      setSavedEmail(email);
                      setIsEditing(false);
                    }}
                  >
                    Save Changes
                  </button>

                  <button
                    className="btn btn-secondary btn-sm"
                    onClick={() => {
                      setName(savedName);
                      setEmail(savedEmail);
                      setIsEditing(false);
                    }}
                  >
                    Cancel
                  </button>
                </>
              )}
            </div>

            <div className="card-body">
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={name}
                    readOnly={!isEditing}

onFocus={(e) => {
  if (!isEditing) e.target.blur();
}}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    readOnly={!isEditing}
                    onFocus={(e) => {
  if (!isEditing) e.target.blur();
}}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Student ID</label>
                  <input
                    type="text"
                    className="form-control"
                    value="STU001"
                    readOnly
                    // tabIndex={isEditing ? 0 : -1}
                    onFocus={(e) => {
  e.target.blur();
}}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Course</label>
                  <input
                    type="text"
                    className="form-control"
                    value="PG-DAC"
                    readOnly
                    onFocus={(e) => {
  e.target.blur();
}}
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
          {/* Change password section */}
          <div className="card shadow-sm mt-4">
            <div className="card-header bg-light">
              <h5 className="mb-0">Change Password</h5>
            </div>

            <div className="card-body">
              <div className="mb-3">
                <label className="form-label">Current Password</label>
                <input
                  type="password"
                  className="form-control"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter current password"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">New Password</label>
                <input
                  type="password"
                  className="form-control"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Confirm New Password</label>
                <input
                  type="password"
                  className="form-control"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                />
              </div>

              <button
                className="btn btn-primary"
                onClick={handlePasswordChange}
              >
                Change Password
              </button>
            </div>
          </div>
        </div>{" "}
        {/* Profile content */}
      </div>{" "}
      //{/* row */}
    </div> //{/* container-fluid */}
  );
}

export default StudentProfile;
