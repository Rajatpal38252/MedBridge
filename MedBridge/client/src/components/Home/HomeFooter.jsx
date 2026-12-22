import { Globe2, HeartHandshake, Mail, ShieldCheck, Sparkles } from "lucide-react";

const footerLinks = [
  { label: "About", href: "#" },
  { label: "Contact", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "Terms", href: "#" },
];

const socials = [
  { icon: Globe2, label: "Web" },
  { icon: HeartHandshake, label: "Care" },
  { icon: Mail, label: "Email" },
];

function HomeFooter() {
  return (
    <footer className="border-t border-blue-100 bg-slate-950 py-16 text-slate-300">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-white">
                <Sparkles size={20} />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">MedBridge</h3>
                <p className="text-sm text-slate-400">Reducing medicine waste, saving lives.</p>
              </div>
            </div>

            <p className="mt-6 max-w-md text-sm leading-7 text-slate-400">
              MedBridge connects donors, pharmacists, and nearby families through a trusted healthcare-sharing experience.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Quick Links</h4>
            <ul className="mt-6 space-y-3 text-sm">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="transition hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Contact</h4>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <a href="mailto:care@medbridge.org" className="transition hover:text-white">
                  care@medbridge.org
                </a>
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck size={16} />
                <span>Safe, verified, and community-led</span>
              </li>
            </ul>

            <div className="mt-6 flex gap-3">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href="#"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 transition hover:border-blue-500 hover:text-white"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-sm text-slate-500">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <p>© 2026 MedBridge. All rights reserved.</p>
            <p>Helping communities share medicine responsibly.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default HomeFooter;
