import { BadgeCheck, Bot, Clock3, Lock, MapPin, Shield } from "lucide-react";

const features = [
  {
    title: "Nearby Medicine Matching",
    description: "Find supplies close to where you live or work in seconds.",
    icon: MapPin,
  },
  {
    title: "AI Medicine Verification",
    description: "Smart checks help flag issues before medicines reach patients.",
    icon: Bot,
  },
  {
    title: "Expiry Date Validation",
    description: "Ensure donated medicines are within allowable use windows.",
    icon: Clock3,
  },
  {
    title: "NGO & Pharmacist Verification",
    description: "Trusted organizations review requests and donations for safety.",
    icon: Shield,
  },
  {
    title: "Secure User Accounts",
    description: "Personalized donor and requester profiles keep every interaction safe.",
    icon: Lock,
  },
  {
    title: "Fast Request Process",
    description: "A simple request flow helps urgent needs get responded to faster.",
    icon: BadgeCheck,
  },
];

function WhyMedBridge() {
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Why MedBridge</p>
          <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
            Built for safe, fast, and human-centered medicine sharing
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <Icon size={22} />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-gray-900">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyMedBridge;
