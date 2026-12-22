import { ArrowRight, HeartHandshake, Leaf, ShieldCheck, Users } from "lucide-react";

function ImpactSection() {
  return (
    <section id="impact" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Impact</p>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
              Every donation can save a life
            </h2>
            <p className="mt-5 text-lg leading-8 text-gray-600">
              MedBridge helps communities reduce unnecessary waste while making critical medicines more accessible.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { title: "Reduce medicine waste", icon: Leaf },
                { title: "Help low-income families", icon: HeartHandshake },
                { title: "Protect the environment", icon: ShieldCheck },
                { title: "Support community healthcare", icon: Users },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-center gap-3 rounded-2xl bg-blue-50 p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-blue-600">
                      <Icon size={18} />
                    </div>
                    <span className="font-medium text-gray-800">{item.title}</span>
                  </div>
                );
              })}
            </div>

            <a
              href="/find-medicine"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Explore available medicines <ArrowRight size={18} />
            </a>
          </div>

          <div className="rounded-[2rem] border border-blue-100 bg-gradient-to-br from-blue-600 to-cyan-500 p-8 shadow-[0_24px_80px_-24px_rgba(37,99,235,0.45)]">
            <div className="rounded-[1.5rem] bg-white/90 p-8 backdrop-blur">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">Community Reach</p>
                  <h3 className="mt-2 text-2xl font-bold text-gray-900">Today’s impact snapshot</h3>
                </div>
                <div className="rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
                  Live
                </div>
              </div>

              <div className="mt-8 space-y-4">
                <div className="rounded-2xl border border-blue-100 bg-slate-50 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-800">Medicine requests matched</span>
                    <span className="text-xl font-bold text-blue-600">84%</span>
                  </div>
                </div>
                <div className="rounded-2xl border border-blue-100 bg-slate-50 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-800">Verified donors this week</span>
                    <span className="text-xl font-bold text-blue-600">126</span>
                  </div>
                </div>
                <div className="rounded-2xl border border-blue-100 bg-slate-50 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-gray-800">Communities supported</span>
                    <span className="text-xl font-bold text-blue-600">48</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ImpactSection;
