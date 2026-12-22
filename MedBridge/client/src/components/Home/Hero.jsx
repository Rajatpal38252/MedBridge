import { ArrowRight, HeartPulse, ShieldCheck, Stethoscope } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

function Hero() {
  const navigate = useNavigate();
  const { isLoggedIn: loggedIn } = useAuth();

  const handlePrimaryAction = () => {
    navigate(loggedIn ? "/donate" : "/login");
  };

  const handleSecondaryAction = () => {
    navigate(loggedIn ? "/find-medicine" : "/login");
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-white py-24 sm:py-28">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.16),_transparent_45%)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-2 text-sm font-medium text-blue-700 shadow-sm backdrop-blur">
            <HeartPulse size={16} />
            Trusted medicine redistribution for healthier communities
          </div>

          <h1 className="mt-8 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            Reduce Medicine Waste.
            <span className="block text-blue-600">Save Lives.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600">
            MedBridge helps donors safely share unused sealed medicines with nearby patients and care providers who need them most.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <button
              type="button"
              onClick={handlePrimaryAction}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition duration-200 hover:-translate-y-0.5 hover:bg-blue-700 active:scale-[0.98]"
            >
              Donate Medicine <ArrowRight size={18} />
            </button>
            <button
              type="button"
              onClick={handleSecondaryAction}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-blue-200 bg-white px-7 py-3.5 font-semibold text-blue-700 transition duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-blue-50 active:scale-[0.98]"
            >
              Find Medicine
            </button>
          </div>

          <div className="mt-10 flex flex-wrap gap-4 text-sm text-gray-600">
            <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm">
              <ShieldCheck size={16} className="text-blue-600" />
              Verified donations
            </div>
            <div className="flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-sm">
              <Stethoscope size={16} className="text-blue-600" />
              Local healthcare support
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-blue-400/20 to-cyan-300/20 blur-3xl" />
          <div className="relative rounded-[2rem] border border-blue-100 bg-white/90 p-6 shadow-[0_30px_90px_-30px_rgba(37,99,235,0.45)] backdrop-blur">
            <div className="rounded-[1.5rem] bg-gradient-to-br from-blue-600 via-sky-500 to-cyan-400 p-8 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-100">Healthcare Access</p>
                  <h2 className="mt-3 text-2xl font-semibold">Connected care, one donation at a time</h2>
                </div>
                <div className="rounded-2xl bg-white/20 p-3">
                  <HeartPulse size={24} />
                </div>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-white/15 p-4">
                  <p className="text-3xl font-bold">24/7</p>
                  <p className="mt-2 text-sm text-blue-50">Request visibility</p>
                </div>
                <div className="rounded-2xl bg-white/15 p-4">
                  <p className="text-3xl font-bold">100%</p>
                  <p className="mt-2 text-sm text-blue-50">Safety-minded review</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;