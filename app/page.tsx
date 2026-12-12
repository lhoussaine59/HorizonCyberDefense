export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-6xl font-bold text-cyan-400 mb-6">
        Horizon Cyber Defense
      </h1>

      <p className="text-xl max-w-3xl text-gray-300">
        Expertise en cybersécurité, cloud computing, analyse SOC,
        pentest, gestion des risques et protection des systèmes
        d'information.
      </p>

      <div className="mt-8 flex gap-4">
        <a
          href="#services"
          className="bg-cyan-500 text-black px-6 py-3 rounded-lg font-bold"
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
    </main>
  );
}
