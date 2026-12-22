import { ArrowRight, CheckCircle2, HandHeart, ShieldCheck, Search, Truck } from "lucide-react";

const steps = [
  {
    title: "Donate unused sealed medicines",
    description: "Share medicines you no longer need from a safe and verified household supply.",
    icon: HandHeart,
  },
  {
    title: "Medicine is verified",
    description: "Each donation is reviewed for expiry, safety, and authenticity before listing.",
    icon: ShieldCheck,
  },
  {
    title: "Nearby patients discover medicines",
    description: "Families and care organizations can browse available supplies close to them.",
    icon: Search,
  },
  {
    title: "Medicine reaches someone in need",
    description: "The request is fulfilled quickly through trusted local coordination.",
    icon: Truck,
  },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">How It Works</p>
          <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
            From donation to delivery in four simple steps
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            MedBridge creates a transparent path from surplus medicine to patients who need it most.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={step.title} className="relative">
                <div className="rounded-3xl border border-gray-100 bg-slate-50 p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white">
                    <Icon size={22} />
                  </div>
                  <p className="mt-6 text-sm font-semibold uppercase tracking-[0.25em] text-blue-500">
                    Step {index + 1}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold text-gray-900">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-gray-600">{step.description}</p>
                </div>

                {index < steps.length - 1 && (
                  <div className="hidden lg:flex absolute right-[-20px] top-1/2 -translate-y-1/2 text-blue-400">
                    <ArrowRight size={22} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;
