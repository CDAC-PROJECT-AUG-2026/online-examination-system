import { Link, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import StudentSidebar from "../../components/student/StudentSidebar";

// Page to show exam instructions before starting the exam
function ExamInstructions() {
  // Store camera permission status
  const [cameraStatus, setCameraStatus] = useState("Not checked");

  // Check whether the camera preview is ready
  const [cameraReady, setCameraReady] = useState(false);

  // Store reference to the video element
  const videoRef = useRef(null);

  // Store the camera stream
  const streamRef = useRef(null);

  const navigate = useNavigate();

  // Stop camera when leaving the instructions page
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  // Attach camera stream after video element is rendered
  useEffect(() => {
    if (cameraReady && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;

      videoRef.current.play().catch((error) => {
        console.error("Video Playback Error:", error);
      });
    }
  }, [cameraReady]);

  // Check camera permission and display live preview
  const handleCameraCheck = async () => {
    try {
      // Ask browser for camera permission
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });

      // Store the camera stream
      streamRef.current = stream;

      // Update camera status
      setCameraStatus("Camera is working");
      setCameraReady(true);
    } catch (error) {
      // Show the actual camera error
      setCameraStatus(error.message);
      setCameraReady(false);
      console.error("Camera Error:", error);
    }
  };
  // Open fullscreen and then start the exam
  const handleStartExam = async () => {
    try {
      await document.documentElement.requestFullscreen();
      navigate("/student/start-exam");
    } catch (error) {
      alert("Fullscreen is required to start the exam.");
      console.error("Fullscreen Error:", error);
    }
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
        {/* Exam instructions content */}
        <div className="col-md-9 col-lg-10 p-4">
          <h2>Exam Instructions</h2>
          <p className="text-muted">
            Please read all instructions carefully before starting your exam.
          </p>
          {/* Exam details */}
          <div className="card shadow-sm mb-4">
            <div className="card-body">
              <h5 className="card-title">Java Programming</h5>
              <hr />
              <div className="row g-3">
                <div className="col-md-4">
                  <strong>Duration:</strong>
                  <p>60 Minutes</p>
                </div>

                <div className="col-md-4">
                  <strong>Total Questions:</strong>
                  <p>50</p>
                </div>

                <div className="col-md-4">
                  <strong>Total Marks:</strong>
                  <p>100</p>
                </div>
              </div>{" "}
              {/* row */}
            </div>{" "}
            {/* card-body */}
          </div>{" "}
          {/* Exam details card */}
          {/* Important exam rules */}
          <div className="card shadow-sm mb-4">
            <div className="card-header bg-light">
              <h5 className="mb-0">Important Instructions</h5>
            </div>
            <div className="card-body">
              <ul className="mb-0">
                <li className="mb-2">The exam duration is 60 minutes.</li>
                <li className="mb-2">Each question carries 2 marks.</li>
                <li className="mb-2">
                  You can navigate between questions during the exam.
                </li>
                <li className="mb-2">
                  Your answers should be saved before submitting.
                </li>
                <li className="mb-2">
                  Do not refresh or close the exam window.
                </li>
                <li className="mb-2">
                  Camera access will be required for online proctoring.
                </li>
                <li className="mb-2">
                  Avoid switching tabs or using restricted keyboard actions.
                </li>
                <li>Once submitted, you cannot change your answers.</li>
              </ul>
            </div>{" "}
            {/* card-body */}
          </div>{" "}
          {/* Important instructions card */}
          {/* Camera permission check section */}
          <div className="card shadow-sm mb-4">
            <div className="card-body">
              <h5>Camera Verification</h5>
              <p>Please allow camera access before starting the exam.</p>

              {/* Show current camera permission status */}
              <p>
                Camera Status: <strong>{cameraStatus}</strong>
              </p>

              {/* Show live camera preview */}
              {cameraReady && (
                <video
                  ref={videoRef}
                  autoPlay
                  muted
                  playsInline
                  className="w-100 rounded border mb-3"
                  style={{ maxWidth: "400px" }}
                />
              )}

              {/* Button to check camera permission */}
              <button
                className="btn btn-outline-primary"
                onClick={handleCameraCheck}
              >
                Check Camera
              </button>
            </div>{" "}
            {/* card-body */}
          </div>{" "}
          {/* Camera verification card */}
          {/* Back to available exams */}
          <Link to="/student/exams" className="btn btn-outline-secondary">
            Back to Available Exams
          </Link>
          {/* Start exam after camera check */}
          {cameraReady && (
            <button className="btn btn-success ms-2" onClick={handleStartExam}>
              Start Exam
            </button>
          )}
        </div>{" "}
        {/* Exam instructions content */}
      </div>{" "}
      {/* row */}
    </div> //{/* container-fluid */}
  );
}

export default ExamInstructions;
