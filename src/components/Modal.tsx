import { useEffect, useRef, useState } from "react";

function Modal() {
  const [open, setOpen] = useState(false);

  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  function closeModal() {
    setOpen(false);

    setTimeout(() => {
      openButtonRef.current?.focus();
    }, 0);
  }

  useEffect(() => {
    if (!open) return;

    // Move focus to Close button
    setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    function handleKeyDown(event: KeyboardEvent) {
      // ESC closes modal
      if (event.key === "Escape") {
        closeModal();
      }

      // Trap focus inside modal
      if (event.key === "Tab") {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <>
      <button
        ref={openButtonRef}
        onClick={() => setOpen(true)}
        className="border px-4 py-2 rounded hover:bg-gray-100"
      >
        Open Modal
      </button>

      {open && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="dialog-title"
            className="bg-white p-6 rounded-lg shadow-lg w-96"
          >
            <h2
              id="dialog-title"
              className="text-xl font-bold"
            >
              Example Dialog
            </h2>

            <p className="mt-3 text-gray-700">
              This is an accessible modal.
            </p>

            <button
              ref={closeButtonRef}
              onClick={closeModal}
              className="mt-5 border px-4 py-2 rounded hover:bg-gray-100"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Modal;