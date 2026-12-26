import { useState } from "react";
import { Check, X } from "lucide-react";

const replies = {
  pending: "HR is reviewing your request for 12 May.",
  approved: "HR approved your leave for 12 May.",
  rejected: "HR rejected your leave request for 12 May.",
};

export function LeaveExample() {
  const [decision, setDecision] = useState<keyof typeof replies>("pending");

  return (
    <section className="leave-example" aria-labelledby="leave-example-title">
      <div>
        <h2 id="leave-example-title">Try a leave decision</h2>
        <p>Choose HR’s decision to preview the message the employee receives.</p>
        <div className="leave-actions" role="group" aria-label="Example HR decision">
          <button
            type="button"
            aria-pressed={decision === "approved"}
            onClick={() => setDecision("approved")}
          >
            <Check size={18} aria-hidden="true" /> Approve
          </button>
          <button
            type="button"
            aria-pressed={decision === "rejected"}
            onClick={() => setDecision("rejected")}
          >
            <X size={18} aria-hidden="true" /> Reject
          </button>
          <button type="button" onClick={() => setDecision("pending")}>
            Reset
          </button>
        </div>
        <small>Fictional request. No messages are sent.</small>
      </div>
      <div className="leave-chat">
        <p>
          <strong>Employee</strong>I’d like to take 12 May off.
        </p>
        <p role="status" aria-atomic="true">
          <strong>Leave assistant</strong>
          {replies[decision]}
        </p>
      </div>
    </section>
  );
}
