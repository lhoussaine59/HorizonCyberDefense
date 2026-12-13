import React from 'react';
// Importez vos icônes ici (ex: lucide-react). J'utilise des placeholders SVG pour l'exemple.
const IconPlaceholder = () => (
  <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
  </svg>
);

const dataServices = [
  { id: '01', title: 'Audit Cybersécurité', desc: 'Évaluez votre posture de sécurité et identifiez les priorités d\'action.' },
  { id: '02', title: 'Gestion des Vulnérabilités', desc: 'Détectez, hiérarchisez et corrigez les failles avant leur exploitation.' },
  { id: '03', title: 'SOC / SIEM', desc: 'Centralisez les signaux et améliorez la détection des incidents.' },
  { id: '04', title: 'Microsoft 365', desc: 'Protégez la collaboration, les identités et les données de vos équipes.' },
  { id: '05', title: 'Azure & Azure Arc', desc: 'Unifiez la gouvernance et la sécurité de vos environnements hybrides.' },
  { id: '06', title: 'Hyper-V', desc: 'Consolidez et sécurisez vos infrastructures virtualisées.' },
  { id: '07', title: 'VMware', desc: 'Optimisez la résilience de vos plateformes et charges de travail.' },
  { id: '08', title: 'Sécurité Réseau', desc: 'Maîtrisez les flux et renforcez chaque point d\'accès à votre système.' },
  { id: '09', title: 'Sensibilisation Cyber', desc: 'Faites de vos collaborateurs votre première ligne de défense.' },
];

export default function CyberDefensePage() {
  return (
    <div className="min-h-screen bg-[#0b1221] text-white p-8 md:p-16 font-sans">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto mb-12">
        <p className="text-cyan-400 font-bold text-sm tracking-wider uppercase mb-2">01 / NOS EXPERTISES</p>
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Une défense à <span className="text-cyan-400">360°</span>.
        </h1>
        <p className="text-gray-400 max-w-2xl text-lg">
          Des compétences complémentaires pour identifier les risques, renforcer votre environnement et garder une longueur d'avance.
        </p>
      </div>

      {/* Grid Section */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {dataServices.map((item) => (
          <div 
            key={item.id} 
            className="group relative bg-[#111c30] border border-slate-700/50 rounded-xl p-6 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-[0_0_20px_rgba(6,182,212,0.15)]"
          >
            {/* Top Row: Icon & Number */}
            <div className="flex justify-between items-start mb-6">
              <div className="p-2 bg-slate-800/50 rounded-lg border border-slate-700/50">
                <IconPlaceholder />
              </div>
              <span className="text-slate-600 font-mono text-sm">{item.id}</span>
            </div>

            {/* Content */}
            <h3 className="text-xl font-bold mb-2 text-white">{item.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
