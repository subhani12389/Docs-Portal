"use client";

import { useState } from "react";

export default function FeedbackWidget() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
  };

  return (
    <div className="mt-10">
      <textarea
        data-testid="feedback-input"
        className="border w-full p-2"
        placeholder="Leave feedback..."
      />

      <button
        data-testid="feedback-submit"
        onClick={handleSubmit}
        className="mt-2 px-3 py-1 border"
      >
        Submit
      </button>

      {submitted && (
        <div data-testid="feedback-success-message" className="mt-2 text-green-600">
          Thank you for your feedback!
        </div>
      )}
    </div>
  );
}