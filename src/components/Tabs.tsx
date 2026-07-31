import { useState, useRef } from "react";

const tabs = [
  {
    id: "tab1",
    label: "HTML",
    content: "HTML provides the structure of a webpage.",
  },
  {
    id: "tab2",
    label: "CSS",
    content: "CSS is used to style webpages.",
  },
  {
    id: "tab3",
    label: "JavaScript",
    content: "JavaScript adds interactivity to webpages.",
  },
];

function Tabs() {
  const [activeTab, setActiveTab] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleKeyDown = (event: React.KeyboardEvent, index: number) => {
    let newIndex = index;

    if (event.key === "ArrowRight") {
      newIndex = (index + 1) % tabs.length;
    }

    if (event.key === "ArrowLeft") {
      newIndex = (index - 1 + tabs.length) % tabs.length;
    }

    if (newIndex !== index) {
      setActiveTab(newIndex);
      tabRefs.current[newIndex]?.focus();
    }
  };

  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold mb-4">Accessible Tabs</h2>

      <div role="tablist" className="flex gap-2 border-b pb-2">
        {tabs.map((tab, index) => (
          <button
            key={tab.id}
            ref={(el) => {
              tabRefs.current[index] = el;
            }}
            role="tab"
            id={tab.id}
            aria-selected={activeTab === index}
            aria-controls={`${tab.id}-panel`}
            tabIndex={activeTab === index ? 0 : -1}
            onClick={() => setActiveTab(index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={`px-4 py-2 rounded ${
              activeTab === index
                ? "bg-blue-600 text-white"
                : "bg-gray-200"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`${tabs[activeTab].id}-panel`}
        aria-labelledby={tabs[activeTab].id}
        className="mt-4 border p-4 rounded bg-white"
      >
        {tabs[activeTab].content}
      </div>
    </div>
  );
}

export default Tabs;