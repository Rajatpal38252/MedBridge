function Problem() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-5xl font-bold text-center text-gray-900">
          Why MedBridge?
        </h2>

        <p className="text-center text-gray-600 text-xl mt-6 max-w-3xl mx-auto">
          Every year, thousands of perfectly usable medicines expire inside homes,
          while many patients struggle to afford the same medicines.
          MedBridge bridges this gap safely and responsibly.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          <div className="bg-red-50 rounded-2xl p-8 shadow">
            <h3 className="text-2xl font-bold">💊 Medicine Waste</h3>

            <p className="mt-4 text-gray-600">
              Large quantities of sealed medicines remain unused after treatment
              and eventually expire.
            </p>
          </div>

          <div className="bg-green-50 rounded-2xl p-8 shadow">
            <h3 className="text-2xl font-bold">❤️ Help Patients</h3>

            <p className="mt-4 text-gray-600">
              Patients who cannot afford medicines can search nearby and request
              available medicines.
            </p>
          </div>

          <div className="bg-blue-50 rounded-2xl p-8 shadow">
            <h3 className="text-2xl font-bold">🌍 Better Environment</h3>

            <p className="mt-4 text-gray-600">
              Reducing medicine waste also reduces environmental pollution and
              promotes responsible healthcare.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Problem;