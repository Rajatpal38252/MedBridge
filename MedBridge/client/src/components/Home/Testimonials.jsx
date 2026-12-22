const testimonials = [
  {
    name: "Dr. Aditi Rao",
    role: "Lead Physician, City Care Clinic",
    quote:
      "MedBridge helps us connect patients with safe medicine in ways that feel trusted and efficient.",
    initials: "AR",
  },
  {
    name: "Mina Patel",
    role: "Community Pharmacist",
    quote:
      "The verification process gives our team confidence while helping families get support quickly.",
    initials: "MP",
  },
  {
    name: "Sanjay Nair",
    role: "Volunteer Donor",
    quote:
      "It feels meaningful to know that unused medicines can still make a difference in someone’s life.",
    initials: "SN",
  },
];

function Testimonials() {
  return (
    <section className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">Testimonials</p>
          <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
            Trusted by healthcare professionals and community supporters
          </h2>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {testimonials.map((person) => (
            <div key={person.name} className="rounded-3xl border border-gray-100 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 font-semibold text-white">
                  {person.initials}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{person.name}</h3>
                  <p className="text-sm text-gray-500">{person.role}</p>
                </div>
              </div>
              <p className="mt-6 text-sm leading-7 text-gray-600">“{person.quote}”</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
