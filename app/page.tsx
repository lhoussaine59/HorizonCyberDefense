export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center">

        <h1 className="text-6xl font-bold text-cyan-400 mb-6">
          Horizon Cyber Defense
        </h1>

        <p className="text-xl max-w-3xl text-gray-300">
          Expertise en cybersécurité, cloud computing,
          SOC, pentest, gestion des risques et
          protection des systèmes d'information.
        </p>

        <div className="mt-10 flex gap-4">
          <a
            href="#services"
            className="bg-cyan-500 hover:bg-cyan-600 text-black font-bold px-6 py-3 rounded-lg"
          >
            Nos Services
          </a>

          <a
            href="#contact"
            className="border border-cyan-500 text-cyan-400 px-6 py-3 rounded-lg"
          >
            Contact
          </a>
        </div>

      </div>
    </main>
  );
}
