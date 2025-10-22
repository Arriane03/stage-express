import React from "react";
import { motion } from "framer-motion";
import { FaUsers, FaLaptopCode, FaHandshake, FaStar, FaChartLine, FaSmileBeam, FaClock } from "react-icons/fa";

const fadeUpVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

export default function App() {
  return (
    <div className="bg-gray-950 text-gray-100 min-h-screen font-sans">

      {/* NAVBAR */}
      <header className="flex justify-between items-center px-8 py-6 border-b border-gray-800 sticky top-0 bg-gray-950 z-50">
        <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-violet-400 to-orange-400">
          Stage Express
        </h1>
        <nav className="hidden md:flex space-x-6 text-lg">
          <a href="#about" className="hover:text-orange-400 transition">Notre mission</a>
    
          <a href="#stats" className="hover:text-orange-400 transition">Chiffres clés</a>
          <a href="#testimonials" className="hover:text-orange-400 transition">Témoignages</a>
          <a href="#contact" className="hover:text-orange-400 transition">Contact</a>
        </nav>
        <div className="md:hidden flex items-center">
          <button className="text-white text-2xl">☰</button>
        </div>
      </header>

      {/* HERO */}
      <section className="text-left px-8 md:px-16 py-24 bg-gradient-to-b from-gray-900 to-gray-950">
        <motion.h2
          className="text-5xl md:text-6xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-violet-400 to-orange-400"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Trouve ton stage sans stress, on t’accompagne jusqu’à la signature ! 
        </motion.h2>

        <p className="text-xl text-gray-400 max-w-2xl">
          Marre d’envoyer des candidatures sans réponse ? <br />
          Stage Express t’aide à décrocher ton stage en deux mois maximum, du CV à la signature. <br />
          Zéro stress, zéro risque et tu payes 70 € seulement après avoir trouvé ton stage.
        </p>

        <div className="mt-10 space-x-4">
          <a href="#about" className="bg-blue-500 text-white px-8 py-4 text-lg rounded-xl hover:bg-blue-400 transition">Découvrir</a>
          <a href="#contact" className="border border-orange-400 px-8 py-4 text-lg rounded-xl hover:bg-orange-500/10 transition">Nous contacter</a>
        </div>
      </section>

      {/* A PROPOS */}
      <section id="about" className="py-20 px-8 md:px-16">
        <motion.h3
          className="text-4xl font-extrabold text-center mb-16 text-orange-400 uppercase tracking-wide"
          initial="hidden"
          whileInView="visible"
          variants={fadeUpVariant}
        >
          Ta réussite commence ici
        </motion.h3>
        <div className="grid md:grid-cols-3 gap-10 text-center">
          <motion.div className="bg-gray-900 p-8 rounded-2xl shadow-md hover:-translate-y-2 transition" initial="hidden" whileInView="visible" variants={fadeUpVariant}>
            <FaUsers className="text-blue-400 text-5xl mx-auto mb-4" />
            <h4 className="text-2xl font-bold mb-3">Pour les étudiants</h4>
            <p className="text-gray-400">On t’aide à briller, à reprendre confiance et à décrocher le stage que tu mérites.</p>
          </motion.div>
          <motion.div className="bg-gray-900 p-8 rounded-2xl shadow-md hover:-translate-y-2 transition" initial="hidden" whileInView="visible" variants={fadeUpVariant}>
            <FaHandshake className="text-violet-400 text-5xl mx-auto mb-4" />
            <h4 className="text-2xl font-bold mb-3">Pour les entreprises</h4>
            <p className="text-gray-400">Stage Express simplifie ton recrutement en te proposant des candidats motivés, préparés et encadrés. Tu gagnes du temps, tout en accueillant un stagiaire formé et sérieux, prêt à s’intégrer immédiatement.</p>
          </motion.div>
          <motion.div className="bg-gray-900 p-8 rounded-2xl shadow-md hover:-translate-y-2 transition" initial="hidden" whileInView="visible" variants={fadeUpVariant}>
            <FaLaptopCode className="text-orange-400 text-5xl mx-auto mb-4" />
            <h4 className="text-2xl font-bold mb-3">Ton succès d’abord</h4>
            <p className="text-gray-400">Chez Stage Express, la confiance est au cœur de notre engagement. Tu ne payes que lorsque ta convention de stage est signée, jamais avant.</p>
          </motion.div>
        </div>
      </section>

      {/* CHIFFRES CLÉS */}
      <section id="stats" className="py-20 px-8 md:px-16 bg-gray-900">
        <motion.h3
          className="text-4xl font-extrabold text-center mb-16 text-blue-400 uppercase tracking-wide"
          initial="hidden"
          whileInView="visible"
          variants={fadeUpVariant}
        >
          Nos résultats en chiffres
        </motion.h3>
        <div className="grid md:grid-cols-3 gap-10 text-center">
          {[
            { icon: <FaChartLine className="text-violet-400 text-6xl mx-auto mb-4" />, value: "98%", text: "de nos étudiants trouvent un stage en moins d’un mois" },
            { icon: <FaSmileBeam className="text-blue-400 text-6xl mx-auto mb-4" />, value: "4.9/5", text: "de satisfaction moyenne sur nos accompagnements" },
            { icon: <FaClock className="text-orange-400 text-6xl mx-auto mb-4" />, value: "2 semaines", text: "de délai moyen pour obtenir un entretien" }
          ].map((s, i) => (
            <motion.div key={i} className="bg-gray-800 p-10 rounded-2xl shadow-md hover:-translate-y-2 transition" initial="hidden" whileInView="visible" variants={fadeUpVariant}>
              {s.icon}
              <h4 className="text-5xl font-bold text-orange-400">{s.value}</h4>
              <p className="text-gray-300 mt-2 text-lg">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* TÉMOIGNAGES */}
      <section id="testimonials" className="py-20 px-8 md:px-16">
        <motion.h3
          className="text-4xl font-extrabold text-center mb-16 text-blue-400 uppercase tracking-wide"
          initial="hidden"
          whileInView="visible"
          variants={fadeUpVariant}
        >
          Ils en parlent
        </motion.h3>
        <div className="flex flex-wrap justify-center gap-8">
          {[
            { name: "Sarah, Ressources humaines", text: "Avant Stage Express, j’étais complètement perdue. J’avais envoyé des centaines de candidatures sans jamais obtenir de réponse. Grâce à leur accompagnement personnalisé, j’ai non seulement refait mon CV et ma lettre de motivation, mais j’ai aussi appris à me présenter avec confiance lors des entretiens. J’ai enfin décroché mon stage en moins d’un mois ! Et le meilleur ? Je n’ai payé que 70€ après la signature. Merci particulier à Arriane, très sympa et attentionnée. Merci à toute l'équipe pour votre soutien et votre énergie positive", stars: 5 },
            { name: "Martin, Informatique", text: "J’étais en panique : ma date limite approchait et je n’avais toujours pas trouvé de stage. J'étais à bout et souvent je pleurais car je voyais déjà mon année académique en échec juste à cause du stage. Je me suis raproché de stage express via une connaissance à moi et ils ont pris le relais immédiatement, m'ont orienté chez leurs partenaires et préparer mes entretiens. Leur accompagnement m’a donné une confiance incroyable. Aujourd’hui, je suis en stage dans l’entreprise de mes rêves, et je n’ai payé qu’après avoir signé ma convention. C’est rassurant et motivant", stars: 5 },
            { name: "Inès, Comptabilité", text: "Je pensais que trouver un stage rapidement était impossible pour moi. C'est avec beaucoup d'hésitation que j'ai contacté stage express pour trouver mon stage. J'ai été agréablement surprise de la rapidité. En un mois j'ai signé ma convention de stage. Ils m'ont prouvé le contraire et chaque étape avec eux était claire, chaque conseil pertinent, et j’ai reçu un suivi jusqu’à la signature. Aujourd’hui, je suis fière de mon stage et de ce que j’ai accompli. Leur méthode fonctionne vraiment, et on ne paie qu’une fois que tout est concrétisé. Je recommande à 100%", stars: 5 }
          ].map((t, i) => (
            <motion.div key={i} className="bg-gray-900 p-6 rounded-2xl shadow-md max-w-sm text-center" initial="hidden" whileInView="visible" variants={fadeUpVariant}>
              <p className="italic text-gray-300 mb-3">“{t.text}”</p>
              <div className="flex justify-center mb-2">
                {[...Array(t.stars)].map((_, i) => (
                  <FaStar key={i} className="text-orange-400" />
                ))}
              </div>
              <p className="font-semibold text-violet-400">— {t.name}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 px-8 md:px-16 text-center bg-gray-900">
        <h3 className="text-4xl font-extrabold mb-6 text-orange-400 uppercase tracking-wide">Contact</h3>
        <p className="text-gray-400 mb-2">
          Une question, une suggestion ou une envie de collaborer ?
        </p>
        <p className="text-gray-300 mb-1">Email : contact@stage-express.com</p>
        <p className="text-gray-300">Téléphone : +33 7 58 81 47 54</p>
      </section>

      {/* FOOTER */}
      <footer className="text-center py-8 border-t border-gray-800 text-gray-500 text-sm">
        © {new Date().getFullYear()} Stage Express — Trouve ton stage plus vite
      </footer>
    </div>
  );
}
