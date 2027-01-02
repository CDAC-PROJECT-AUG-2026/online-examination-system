import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import StudentDashboard from "../pages/student/StudentDashboard";
import AvailableExams from "../pages/student/AvailableExams";
import ExamHistory from "../pages/student/ExamHistory";
import Results from "../pages/student/Results";
import StudentProfile from "../pages/student/StudentProfile";
import ExamInstructions from "../pages/student/ExamInstructions";
import ExamAttempt from "../pages/student/ExamAttempt";
import ExamDetails from "../pages/student/ExamDetails";
import UpcomingExams from "../pages/student/UpcomingExams";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Default URL par login page open hoga */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      {/* Student dashboard page */}
      <Route path="/student/dashboard" element={<StudentDashboard />} />
      <Route path="/student/exams" element={<AvailableExams />} />
      <Route path="/student/history" element={<ExamHistory />} />
      <Route path="/student/results" element={<Results />} />
      <Route path="/student/profile" element={<StudentProfile />} />
      <Route path="/student/exam-instructions" element={<ExamInstructions />} />
      <Route path="/student/start-exam" element={<ExamAttempt />} />
      <Route path="/student/exam-details" element={<ExamDetails />} />
      <Route path="/student/upcoming-exams" element={<UpcomingExams />} />
    </Routes>
  );
}

export default AppRoutes;
