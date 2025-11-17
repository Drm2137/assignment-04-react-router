// src/pages/Feedback.js
import React, { useRef, useState } from "react";

function Feedback() {
  const nicknameRef = useRef(null);
  const ratingRef = useRef(null);
  const recommendRef = useRef(null);
  const commentsRef = useRef(null);

  const [submittedData, setSubmittedData] = useState(null);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const nickname = nicknameRef.current.value;
    const rating = ratingRef.current.value;
    const wouldRecommend = recommendRef.current.checked;
    const comments = commentsRef.current.value;

    if (!rating) {
      setError("Rating is required.");
      setSubmittedData(null);
      return;
    }

    setError("");
    setSubmittedData({
      nickname,
      rating,
      wouldRecommend,
      comments,
    });

    // You could optionally clear the form
    nicknameRef.current.value = "";
    ratingRef.current.value = "3";
    recommendRef.current.checked = false;
    commentsRef.current.value = "";
  };

  return (
    <section>
      <h1>Feedback</h1>
      <p>Share your feedback about this app.</p>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "1rem" }}>
          <label>
            Nickname: <br />
            <input
              type="text"
              ref={nicknameRef}
              placeholder="Optional nickname"
              style={{ width: "100%", padding: "0.5rem" }}
            />
          </label>
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label>
            Rating (1–5): <br />
            <select
              defaultValue="3"
              ref={ratingRef}
              style={{ width: "100%", padding: "0.5rem" }}
            >
              <option value="">Select rating</option>
              <option value="1">1 - Poor</option>
              <option value="2">2 - Fair</option>
              <option value="3">3 - Good</option>
              <option value="4">4 - Very Good</option>
              <option value="5">5 - Excellent</option>
            </select>
          </label>
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label>
            <input type="checkbox" ref={recommendRef} /> Would recommend this app
          </label>
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label>
            Comments: <br />
            <textarea
              ref={commentsRef}
              rows={4}
              placeholder="Any additional comments..."
              style={{ width: "100%", padding: "0.5rem" }}
            />
          </label>
        </div>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <button type="submit">Submit Feedback</button>
      </form>

      {submittedData && (
        <div
          style={{
            marginTop: "1.5rem",
            padding: "1rem",
            border: "1px solid #ddd",
            borderRadius: "4px",
          }}
        >
          <h2>Feedback Summary</h2>
          <p>
            <strong>Nickname:</strong>{" "}
            {submittedData.nickname || "(not provided)"}
          </p>
          <p>
            <strong>Rating:</strong> {submittedData.rating} / 5
          </p>
          <p>
            <strong>Would Recommend:</strong>{" "}
            {submittedData.wouldRecommend ? "Yes" : "No"}
          </p>
          <p>
            <strong>Comments:</strong>{" "}
            {submittedData.comments || "(no comments)"}
          </p>
        </div>
      )}
    </section>
  );
}

export default Feedback;
