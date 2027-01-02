import StudentSidebar from "../../components/student/StudentSidebar";
// Page to show student's published exam results
function Results() {
  return (
    <div className="container-fluid">
  <div className="row">

    {/* Sidebar section */}
    <div className="col-md-3 col-lg-2 bg-light min-vh-100 p-3">
      <h4 className="mb-4">Exam Portal</h4>
      <StudentSidebar />
    </div> {/* Sidebar section */}

    {/* Results content */}
    <div className="col-md-9 col-lg-10 p-4">
      <h2>My Results</h2>
      <p>View your published exam results here.</p>
      {/* Overall performance summary */}
<div className="row mt-4 mb-4">
  <div className="col-md-3 mb-3">
    <div className="card shadow-sm">
      <div className="card-body">
        <h6 className="text-muted">Exams Completed</h6>
        <h3>2</h3>
      </div>
    </div>
  </div>

  <div className="col-md-3 mb-3">
    <div className="card shadow-sm">
      <div className="card-body">
        <h6 className="text-muted">Average Percentage</h6>
        <h3>63.5%</h3>
      </div>
    </div>
  </div>

  <div className="col-md-3 mb-3">
    <div className="card shadow-sm">
      <div className="card-body">
        <h6 className="text-muted">Exams Passed</h6>
        <h3 className="text-success">1</h3>
      </div>
    </div>
  </div>

  <div className="col-md-3 mb-3">
    <div className="card shadow-sm">
      <div className="card-body">
        <h6 className="text-muted">Exams Failed</h6>
        <h3 className="text-danger">1</h3>
      </div>
    </div>
  </div>
</div>
      {/* Table to show published exam results */}
<div className="table-responsive mt-4">
  <table className="table table-bordered table-hover">

    <thead className="table-light">
  <tr>
    <th>Exam Name</th>
    <th>Subject</th>
    <th>Exam Date</th>
    <th>Total Marks</th>
    <th>Marks Obtained</th>
    <th>Percentage</th>
    <th>Correct Answers</th>
    <th>Incorrect Answers</th>
    <th>Result</th>
  </tr>
</thead>
    <tbody>
      <tr>
  <td>Java Programming</td>
  <td>Java</td>
  <td>25 Dec 2026</td>
  <td>100</td>
  <td>85</td>
  <td>85%</td>
  <td>42</td>
  <td>8</td>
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
  <td>42%</td>
  <td>21</td>
  <td>29</td>
  <td>
    <span className="badge bg-danger">Failed</span>
  </td>
</tr>
    </tbody>

  </table>
</div>
    </div> {/* Results content */}

  </div> {/* row */}
</div> //{/* container-fluid */}
  );
}

export default Results;