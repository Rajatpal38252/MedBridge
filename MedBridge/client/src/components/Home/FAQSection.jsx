import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Who can donate?",
    answer:
      "Any verified user with unused sealed medicines can contribute to the MedBridge network.",
  },
  {
    question: "Which medicines are accepted?",
    answer:
      "Sealed, unopened, and still-within-valid-use medications are typically accepted after review.",
  },
  {
    question: "Is verification required?",
    answer:
      "Yes. Every donation is checked for safety, expiry, and authenticity before it becomes visible.",
  },
  {
    question: "Is the service free?",
    answer:
      "Yes. The platform is designed to connect donors and recipients without charging for basic access.",
  },
];

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">FAQ</p>
          <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
            Questions about sharing medicines safely
          </h2>
        </div>

        <div className="mt-12 space-y-4">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question} className="rounded-3xl border border-gray-200 bg-slate-50 shadow-sm">
                <button
                  className="flex w-full items-center justify-between px-6 py-5 text-left"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                >
                  <span className="text-lg font-semibold text-gray-900">{item.question}</span>
                  <ChevronDown className={`transition ${isOpen ? "rotate-180" : ""}`} size={20} />
                </button>
                {isOpen && <p className="px-6 pb-6 text-sm leading-7 text-gray-600">{item.answer}</p>}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQSection;
