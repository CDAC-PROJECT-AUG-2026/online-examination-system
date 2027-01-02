import StudentSidebar from "../../components/student/StudentSidebar";
// Page to show student's previous exam attempts
function ExamHistory() {
  return (
    <div className="container-fluid">
  <div className="row">

    {/* Sidebar section */}
    <div className="col-md-3 col-lg-2 bg-light min-vh-100 p-3">
      <h4 className="mb-4">Exam Portal</h4>
      <StudentSidebar />
    </div> {/* Sidebar section */}

    {/* Exam history content */}
    <div className="col-md-9 col-lg-10 p-4">
      <h2>Exam History</h2>
      <p>View your previously attempted exams.</p>
      {/* Table to show previous exam attempts */}
<div className="table-responsive mt-4">
  <table className="table table-bordered table-hover">

    <thead className="table-light">
      <tr>
        <th>Exam Name</th>
        <th>Subject</th>
        <th>Exam Date</th>
        <th>Total Marks</th>
        <th>Marks Obtained</th>
        <th>Status</th>
      </tr>
    </thead>

    <tbody>
      <tr>
        <td>Java Programming</td>
        <td>Java</td>
        <td>25 Dec 2026</td>
        <td>100</td>
        <td>85</td>
        <td>
          <span className="badge bg-success">Passed</span>
        </td>
      </tr>

      <tr>
        <td>Database Management</td>
        <td>DBMS</td>
        <td>20 Dec 2026</td>
        <td>100</td>
        <td>42</td>
        <td>
          <span className="badge bg-danger">Failed</span>
        </td>
      </tr>
    </tbody>

  </table>
</div>
    </div> {/* Exam history content */}

  </div> {/* row */}
</div> //{/* container-fluid */}
  );
}

export default ExamHistory;