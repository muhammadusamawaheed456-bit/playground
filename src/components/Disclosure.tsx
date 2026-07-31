import { useState } from "react";

function Disclosure() {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold mb-4">
        Disclosure
      </h2>

      <button
        id="disclosure-button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="disclosure-panel"
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
      >
        {open ? "Hide Details" : "Show Details"}
      </button>

      {open && (
        <div
          id="disclosure-panel"
          role="region"
          aria-labelledby="disclosure-button"
          className="mt-4 border rounded-lg p-4 bg-gray-50 shadow-sm"
        >
          <p className="text-gray-700">
            This is an accessible disclosure component. It uses{" "}
            <strong>aria-expanded</strong> and{" "}
            <strong>aria-controls</strong> to improve accessibility.
          </p>
        </div>
      )}
    </div>
  );
}

export default Disclosure;