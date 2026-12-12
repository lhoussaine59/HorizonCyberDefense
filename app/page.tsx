export default function Home() {
  const services = [
    "Audit Organisationnel",
    "Gestion des Vulnérabilités",
    "SOC / SIEM",
    "Microsoft 365",
    "Azure & Cloud",
    "Hyper‑V",
    "VMware",
    "Sécurité Réseau",
    "Sensibilisation Cybersécurité",
  ];

  const domaines = [
    "Azure Arc",
    "Hyper‑V",
    "VMware",
    "Wireshark",
    "SOC Labs",
    "Microsoft Sentinel",
  ];

  return (
    <main className="bg-[#030b1d] text-white min-h-screen">
      <section className="min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12">

          <div>
            <p className="text-cyan-400 uppercase tracking-widest mb-4">
              Votre partenaire en cybersécurité
            </p>

            <h1 className="text-6xl font-bold mb-6">
              Horizon <br /> Cyber Defense
            </h1>

            <p className="text-slate-300 text-lg mb-8">
              Sécurisez votre activité. Anticipez les cybermenaces.
              Cybersécurité, Cloud, SOC, Pentest et protection
              des systèmes d'information.
            </p>

            <div className="flex gap-4">
              <a
                href="#services"
                className="bg-cyan-500 text-black px-6 py-3 rounded-lg font-semibold"
              >
                Audit Gratuit
              </a>

              <a
                href="#contact"
                className="border border-cyan-500 px-6 py-3 rounded-lg"
              >
                Contact
              </a>
            </div>
          </div>

          <div className="flex justify-center items-center">
            <div className="relative h-80 w-80 rounded-full border border-cyan-500/40 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full animate-pulse bg-cyan-500/10" />

              <div className="h-40 w-40 rounded-2xl bg-cyan-500/20 border border-cyan-400 flex items-center justify-center text-4xl font-bold text-cyan-300">
                HCD
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-4">
            Une défense à 360°
          </h2>

          <p className="text-slate-400 mb-12">
            Des compétences complémentaires pour renforcer
            votre sécurité numérique.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {services.map((service) => (
              <div
                key={service}
                className="bg-slate-900 border border-cyan-900 rounded-xl p-6 hover:border-cyan-400 transition"
              >
                <h3 className="font-semibold text-cyan-300">
                  {service}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-[#071329]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12">

          <div className="bg-slate-900 rounded-2xl p-8 border border-cyan-900">
            <h3 className="text-2xl font-bold text-cyan-400 mb-6">
              HCD Security Overview
            </h3>

            <div className="grid grid-cols-3 text-center gap-4">
              <div>
                <div className="text-3xl font-bold text-cyan-400">
                  360°
                </div>
                <p>Couverture</p>
              </div>

              <div>
                <div className="text-3xl font-bold text-cyan-400">
                  24/7
                </div>
                <p>Surveillance</p>
              </div>

              <div>
                <div className="text-3xl font-bold text-cyan-400">
                  PRO
                </div>
                <p>Support</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-5xl font-bold">
              Votre sécurité,
              <span className="text-cyan-400">
                {" "}notre priorité
              </span>
            </h2>

            <ul className="mt-8 space-y-4 text-slate-300">
              <li>✔ Expertise Cloud</li>
              <li>✔ Surveillance Continue</li>
              <li>✔ Protection des Données</li>
              <li>✔ Accompagnement Client</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold mb-12">
            Nos domaines d'intervention
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            {domaines.map((item) => (
              <div
                key={item}
                className="bg-slate-900 rounded-xl p-6 border border-slate-800"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-[#071329]">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12">

          <div>
            <h2 className="text-6xl font-bold">
              Rencontrez
              <span className="text-cyan-400"> HCD AI</span>
            </h2>

            <p className="mt-6 text-slate-300">
              Votre assistant cybersécurité nouvelle génération.
            </p>
          </div>

          <div className="flex justify-center">
            <div className="w-72 h-72 rounded-full border-4 border-cyan-400 flex items-center justify-center text-6xl">
              🤖
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10">

          <div>
            <h2 className="text-5xl font-bold">
              Parlons de votre sécurité
            </h2>

            <p className="mt-6 text-slate-300">
              Discutons de vos besoins de cybersécurité.
            </p>
          </div>

          <form className="bg-slate-900 p-8 rounded-2xl border border-cyan-900">
            <input
              className="w-full mb-4 p-3 rounded bg-slate-800"
              placeholder="Nom"
            />

            <input
              className="w-full mb-4 p-3 rounded bg-slate-800"
              placeholder="Email"
            />

            <textarea
              className="w-full mb-4 p-3 rounded bg-slate-800"
              rows={5}
              placeholder="Message"
            />

            <button
              type="submit"
              className="w-full bg-cyan-500 text-black py-3 rounded-lg font-bold"
            >
              Demander un audit
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
