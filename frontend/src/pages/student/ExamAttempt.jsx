import { useCallback, useEffect, useRef, useState } from "react";

// Page where student will attempt the examination
function ExamAttempt() {
  // Sample questions for frontend testing
  const questions = [
    {
      id: 1,
      text: "Which of the following is not a Java feature?",
      options: [
        "Object-oriented",
        "Platform independent",
        "Pointer-based",
        "Secure",
      ],
    },
    {
      id: 2,
      text: "Which keyword is used to inherit a class in Java?",
      options: ["implements", "extends", "inherits", "super"],
    },
    {
      id: 3,
      text: "Which method is the entry point of a Java application?",
      options: ["start()", "run()", "main()", "execute()"],
    },
  ];
  // Store the number of fullscreen warnings
  const [warningCount, setWarningCount] = useState(0);
  // Store whether the student has exited fullscreen
  const [isFullscreen, setIsFullscreen] = useState(true);
  // Store exam details
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(60 * 60);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Store camera details
  const [cameraReady, setCameraReady] = useState(false);
  const [cameraStatus, setCameraStatus] = useState("Checking camera...");
  const [cameraError, setCameraError] = useState("");
  const [submissionReason, setSubmissionReason] = useState("");

  const videoRef = useRef(null);
  const streamRef = useRef(null);
  // Store the latest fullscreen warning count
  const warningCountRef = useRef(0);

  const question = questions[currentQuestion];

  // Check whether the exam is completed
  const examFinished = isSubmitted || timeLeft === 0;

  // Count answered and unanswered questions
  const answeredCount = questions.filter((item) => answers[item.id]).length;

  const unansweredCount = questions.length - answeredCount;

  // Convert seconds into minutes and seconds
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
  };

  // Increase warning count and submit exam after three warnings
  const handleWarning = useCallback(() => {
    const newCount = warningCountRef.current + 1;

    warningCountRef.current = newCount;
    setWarningCount(newCount);

    // Automatically submit exam after three warnings
    if (newCount >= 3) {
      setSubmissionReason("warning-limit");
      setIsSubmitted(true);
    }
  }, []);

  // Start camera and monitor its connection
  useEffect(() => {
    let isMounted = true;

    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: true,
        });

        // Stop camera if the page has already been closed
        if (!isMounted) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        streamRef.current = stream;

        const videoTrack = stream.getVideoTracks()[0];

        // Detect temporary camera interruption
        videoTrack.onmute = () => {
          setCameraStatus("Camera temporarily unavailable");
        };

        // Detect camera disconnection
        videoTrack.onended = () => {
          setCameraReady(false);
          setCameraStatus("Camera disconnected");
          setSubmissionReason("camera");
          setIsSubmitted(true);
        };

        videoTrack.onunmute = () => {
          setCameraStatus("Camera is working");
        };

        setCameraReady(true);
        setCameraStatus("Camera is working");
      } catch (error) {
        if (isMounted) {
          setCameraError(error.message);
          setCameraStatus("Camera unavailable");
          setSubmissionReason("camera-unavailable");
          setIsSubmitted(true);
        }
      }
    };

    startCamera();

    // Stop camera when the exam page is closed
    return () => {
      isMounted = false;

      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => {
          track.onended = null;
          track.onmute = null;
          track.onunmute = null;
          track.stop();
        });

        streamRef.current = null;
      }
    };
  }, []);

  // Display the camera stream in the video element
  useEffect(() => {
    if (videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
    }
  }, [cameraReady]);

  // Stop camera when the exam is completed
  useEffect(() => {
    if (examFinished && streamRef.current) {
      streamRef.current.getTracks().forEach((track) => {
        track.onended = null;
        track.onmute = null;
        track.onunmute = null;
        track.stop();
      });

      streamRef.current = null;
    }
  }, [examFinished]);

  // Detect fullscreen exit and count warnings
  useEffect(() => {
    const handleFullscreenChange = () => {
      const fullscreenActive = Boolean(document.fullscreenElement);

      setIsFullscreen(fullscreenActive);

      if (!fullscreenActive && !examFinished) {
        handleWarning();
      }
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, [examFinished, handleWarning]);

  // Detect and prevent restricted keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (event) => {
      const key = event.key.toLowerCase();

      const restrictedShortcut =
        (event.ctrlKey && ["c", "v", "x", "a", "u"].includes(key)) ||
        (event.ctrlKey && event.shiftKey && ["i", "j", "c"].includes(key)) ||
        key === "f12";

      if (restrictedShortcut) {
        event.preventDefault();

        // Avoid counting repeated key events while a key is held
        if (!event.repeat && !examFinished) {
          handleWarning();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [examFinished, handleWarning]);

// Display warning message when a restricted action is detected
useEffect(() => {
  if (warningCount === 0) return;

  alert(
    `Warning ${warningCount}/3: Restricted action detected. Please follow exam rules.`,
  );
}, [warningCount]);

  // Run timer and stop when exam is completed
  useEffect(() => {
    if (examFinished || !cameraReady) return;

    const timerId = setTimeout(() => {
      setTimeLeft(timeLeft - 1);
    }, 1000);

    // Clear timeout before the next update
    return () => clearTimeout(timerId);
  }, [timeLeft, examFinished, cameraReady]);

  // Save selected answer
  const handleAnswerChange = (option) => {
    if (examFinished) return;

    setAnswers({
      ...answers,
      [question.id]: option,
    });
  };

  // Allow the student to return to fullscreen
  const handleReturnToFullscreen = async () => {
    try {
      await document.documentElement.requestFullscreen();
    } catch (error) {
      alert("Unable to enter fullscreen. Please try again.");
      console.error("Fullscreen Error:", error);
    }
  };

  // Submit the exam manually
  const handleSubmit = () => {
    if (examFinished) return;

    setSubmissionReason("manual");
    setIsSubmitted(true);
    setShowConfirmation(false);

    alert("Your exam has been submitted successfully!");
  };

  // Show submission summary
  if (examFinished) {
    return (
      <div className="container p-4">
        {/* Submission summary */}
        <div
          className="card shadow-sm mx-auto mt-5"
          style={{ maxWidth: "600px" }}
        >
          <div className="card-body text-center p-4">
            {submissionReason === "camera" ? (
              <>
                <h2 className="text-danger">Exam Ended!</h2>
                <p className="text-danger">
                  Your camera was disconnected. The exam has been ended.
                </p>
              </>
            ) : submissionReason === "camera-unavailable" ? (
              <>
                <h2 className="text-danger">Camera Unavailable!</h2>
                <p className="text-danger">
                  Camera access is required to attempt this exam.
                </p>
                <p className="text-muted">{cameraError}</p>
              </>
            ) : submissionReason === "fullscreen" ||
              submissionReason === "warning-limit" ? (
              <>
                <h2 className="text-danger">Exam Auto-Submitted!</h2>
                <p className="text-danger">
                  You reached the maximum of three warnings. Your exam has been
                  submitted automatically.
                </p>
              </>
            ) : (
              <>
                <h2 className="text-success">Exam Submitted Successfully!</h2>
                <p className="text-muted">
                  {timeLeft === 0
                    ? "Exam time has expired."
                    : "Your exam has been completed."}
                </p>
              </>
            )}

            <hr />

            <div className="row">
              <div className="col-6">
                <strong>Total Questions</strong>
                <p>{questions.length}</p>
              </div>

              <div className="col-6">
                <strong>Answered</strong>
                <p>{answeredCount}</p>
              </div>

              <div className="col-6">
                <strong>Unanswered</strong>
                <p>{unansweredCount}</p>
              </div>

              <div className="col-6">
                <strong>Time Remaining</strong>
                <p>{formatTime(timeLeft)}</p>
              </div>
            </div>
            <p className="text-muted mb-0">
              Results will be available after evaluation and publication.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Wait until camera is ready before showing the exam
  if (!cameraReady) {
    return (
      <div className="container text-center p-5">
        <h4>Checking camera...</h4>
        <p>{cameraStatus}</p>
      </div>
    );
  }

  return (
    <div className="container-fluid p-4">
      {/* Exam heading and timer */}
      {/* Show fullscreen warning count */}
      <p>
        Fullscreen Warnings: <strong>{warningCount}/3</strong>
      </p>
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap">
        <div>
          <h2>Java Programming Exam</h2>
          <p className="text-muted">
            Answer all questions before time expires.
          </p>
        </div>

        <h4>
          Time Left: <span className="text-danger">{formatTime(timeLeft)}</span>
        </h4>
      </div>
      {/* Show fullscreen status */}
      <p className="mt-2">
        Fullscreen Status: <strong>{isFullscreen ? "Active" : "Exited"}</strong>
      </p>

      {/* Show button when student exits fullscreen */}
      {!isFullscreen && !examFinished && (
        <div className="alert alert-warning mt-3">
          <p>Please return to fullscreen to continue your exam.</p>

          <button
            className="btn btn-warning"
            onClick={handleReturnToFullscreen}
          >
            Return to Fullscreen
          </button>
        </div>
      )}

      <div className="row g-4">
        {/* Question section */}
        <div className="col-lg-9">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <h5>
                Question {currentQuestion + 1} of {questions.length}
              </h5>
              <h5 className="my-4">{question.text}</h5>

              {/* Answer options */}
              {question.options.map((option, index) => (
                <div className="form-check mb-3" key={index}>
                  <input
                    className="form-check-input"
                    type="radio"
                    name={`question-${question.id}`}
                    id={`option-${question.id}-${index}`}
                    checked={answers[question.id] === option}
                    onChange={() => handleAnswerChange(option)}
                    disabled={!isFullscreen}
                  />

                  <label
                    className="form-check-label"
                    htmlFor={`option-${question.id}-${index}`}
                  >
                    {option}
                  </label>
                </div>
              ))}

              <hr />

              {/* Previous and next buttons */}
              <div className="d-flex justify-content-between">
                <button
                  className="btn btn-secondary"
                  disabled={currentQuestion === 0 || !isFullscreen}
                  onClick={() => setCurrentQuestion(currentQuestion - 1)}
                >
                  Previous
                </button>

                <button
                  className="btn btn-primary"
                  disabled={
                    currentQuestion === questions.length - 1 || !isFullscreen
                  }
                  onClick={() => setCurrentQuestion(currentQuestion + 1)}
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Question palette and submission */}
        <div className="col-lg-3">
          {/* Live camera preview */}
          <div className="mb-4">
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              className="rounded border"
              style={{ width: "200px" }}
            />
            {/* Camera status */}
            <div>
              <span className="badge bg-success mt-2">{cameraStatus}</span>
            </div>
          </div>
          <div className="card shadow-sm">
            <div className="card-body">
              <h5>Question Palette</h5>

              {/* Show all question numbers */}
              <div className="d-flex flex-wrap gap-2 my-3">
                {questions.map((item, index) => (
                  <button
                    key={item.id}
                    disabled={!isFullscreen}
                    className={`btn ${
                      currentQuestion === index
                        ? "btn-primary"
                        : answers[item.id]
                          ? "btn-success"
                          : "btn-outline-secondary"
                    }`}
                    onClick={() => setCurrentQuestion(index)}
                  >
                    {index + 1}
                  </button>
                ))}
              </div>

              <hr />

              {/* Answer summary */}
              <p>
                Answered:{" "}
                <span className="badge bg-success">{answeredCount}</span>
              </p>

              <p>
                Unanswered:{" "}
                <span className="badge bg-secondary">{unansweredCount}</span>
              </p>

              <button
                className="btn btn-danger w-100"
                disabled={!isFullscreen}
                onClick={() => setShowConfirmation(true)}
              >
                Submit Exam
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Submit confirmation popup */}
      {showConfirmation && (
        <div
          className="modal d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirm Submission</h5>

                <button
                  className="btn-close"
                  onClick={() => setShowConfirmation(false)}
                ></button>
              </div>

              <div className="modal-body">
                Are you sure you want to submit your exam?
                <p className="mt-2 mb-0">
                  Unanswered questions: {unansweredCount}
                </p>
              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowConfirmation(false)}
                >
                  Cancel
                </button>

                <button className="btn btn-danger" onClick={handleSubmit}>
                  Confirm Submit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ExamAttempt;
