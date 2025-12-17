import React from 'react';
import { BarChart, ArrowRight, Database, PieChart, Activity, FileSpreadsheet, CheckCircle, Calculator, Sigma, Table, ArrowLeft } from 'lucide-react';

interface ClusterProps {
  onBack: () => void;
}

const ClusterAnalyse: React.FC<ClusterProps> = ({ onBack }) => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="bg-white font-sans selection:bg-primary-100 selection:text-primary-900 animate-fade-in-up">
       {/* Navigation Bar */}
       <div className="bg-white border-b border-gray-100 sticky top-20 z-40 shadow-sm">
        <div className="container mx-auto px-6 py-4">
           <button 
             onClick={onBack}
             className="group flex items-center gap-2 text-slate-500 hover:text-primary-600 transition-colors font-medium text-sm"
           >
             <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
             Retour aux guides
           </button>
        </div>
      </div>

       {/* Hero Header */}
       <div className="relative bg-slate-900 text-white pt-24 pb-24 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
           <img 
             src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2000" 
             alt="Écran analyse de données" 
             className="w-full h-full object-cover opacity-10"
           />
           <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 to-slate-900"></div>
        </div>

        <div className="container mx-auto max-w-5xl relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-primary-600/20 border border-primary-500/30 backdrop-blur-sm text-primary-200 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-8">
            <BarChart className="w-4 h-4" />
            Méthodologie & Statistiques
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-extrabold mb-8 leading-tight tracking-tight">
            Analyse de données pour mémoire et thèse : le guide complet
          </h1>
          <p className="text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto font-light">
            SPSS, R, Excel, NVivo... Comment transformer vos données brutes en résultats scientifiques irréfutables pour valider votre diplôme.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-6 py-16">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Main Content */}
          <div className="lg:w-3/4">
             <article className="prose prose-lg prose-slate max-w-none prose-headings:font-display prose-headings:font-bold prose-headings:text-slate-900 prose-p:text-justify prose-a:text-primary-600 prose-a:no-underline hover:prose-a:underline prose-img:rounded-2xl prose-strong:text-slate-800">
            
            <p className="lead font-medium text-2xl text-slate-700 mb-10 border-l-4 border-primary-500 pl-6 italic">
              L'analyse des résultats, souvent appelée "partie empirique", est le moment de vérité de votre travail de recherche. C'est ici que vous quittez les livres pour le terrain. Que vous ayez fait un questionnaire ou des entretiens, la rigueur est non négociable. Un résultat mal interprété peut invalider toute votre thèse.
            </p>

            <h2 id="quantitative" className="flex items-center gap-3 text-3xl mt-16 mb-8 text-primary-700">
              <PieChart className="w-8 h-8" />
              1. L'analyse quantitative : faire parler les chiffres
            </h2>
            <p>
              Si vous avez diffusé un sondage (Google Forms, Sphinx...), vous vous retrouvez avec des centaines de lignes de données. L'objectif n'est pas de faire des camemberts pour faire joli, mais de tester vos hypothèses.
            </p>
            <p>
              Les logiciels de référence sont <strong>SPSS (IBM)</strong>, <strong>R</strong> (gratuit mais complexe), <strong>Stata</strong> et bien sûr <strong>Excel</strong> pour les traitements simples. Voici les 3 niveaux d'analyse attendus en Master :
            </p>
            
            <div className="space-y-6 my-8 not-prose">
               <div className="flex gap-4 items-start border-b border-slate-100 pb-4">
                 <div className="bg-blue-100 text-blue-600 p-3 rounded-lg"><Calculator className="w-6 h-6"/></div>
                 <div>
                   <h4 className="font-bold text-slate-800 text-lg">Le tri à plat (Descriptif)</h4>
                   <p className="text-slate-600 text-sm">C'est la base. Qui a répondu ? (Âge, sexe, CSP). Quelle est la moyenne ? L'écart-type ? Cela sert à décrire votre échantillon.</p>
                 </div>
               </div>
               <div className="flex gap-4 items-start border-b border-slate-100 pb-4">
                 <div className="bg-blue-100 text-blue-600 p-3 rounded-lg"><Table className="w-6 h-6"/></div>
                 <div>
                   <h4 className="font-bold text-slate-800 text-lg">Le tri croisé (Bivarié)</h4>
                   <p className="text-slate-600 text-sm">On croise deux variables. <em>Exemple : "Les femmes achètent-elles plus de bio que les hommes ?"</em>. On utilise ici le test du Chi-2 ou l'ANOVA.</p>
                 </div>
               </div>
               <div className="flex gap-4 items-start">
                 <div className="bg-blue-100 text-blue-600 p-3 rounded-lg"><Sigma className="w-6 h-6"/></div>
                 <div>
                   <h4 className="font-bold text-slate-800 text-lg">L'analyse multivariée (Explicatif)</h4>
                   <p className="text-slate-600 text-sm">Le niveau expert. On cherche à expliquer un phénomène par plusieurs facteurs en même temps via des régressions linéaires ou logistiques. C'est souvent exigé en M2 ou Thèse.</p>
                 </div>
               </div>
            </div>

            <h2 id="qualitative" className="flex items-center gap-3 text-3xl mt-16 mb-8 text-primary-700">
              <Activity className="w-8 h-8" />
              2. L'analyse qualitative : décrypter le sens
            </h2>
            <p>
              Si vous avez mené des entretiens, vous n'avez pas de chiffres, mais des mots. L'erreur classique est de faire du "résumé". Ce n'est pas de la recherche. Vous devez faire une <strong>analyse de contenu</strong>.
            </p>
            <p>
              La méthode consiste à "coder" vos entretiens (souvent avec un logiciel comme <strong>NVivo</strong>). Vous repérez des thèmes récurrents dans le discours, vous les classez, et vous construisez une grille d'analyse. Dans votre mémoire, chaque affirmation doit être prouvée par un "verbatim" (une citation exacte de l'interviewé).
            </p>

            <h2 id="nettoyage" className="flex items-center gap-3 text-3xl mt-16 mb-8 text-primary-700">
              <FileSpreadsheet className="w-8 h-8" />
              3. Le nettoyage des données (Data Cleaning)
            </h2>
            <p>
              C'est une étape invisible mais cruciale. Une base de données brute contient toujours des erreurs : des gens qui ont répondu n'importe quoi ("ZigZag"), des questions sautées, des valeurs aberrantes (un âge de 150 ans).
            </p>
            <p>
              Si vous lancez vos calculs sur une base sale ("Garbage In"), vos résultats seront faux ("Garbage Out"). Vous devez justifier dans votre méthodologie comment vous avez purifié votre base.
            </p>

            <h2 id="presentation" className="flex items-center gap-3 text-3xl mt-16 mb-8 text-primary-700">
              <BarChart className="w-8 h-8" />
              4. La présentation académique des résultats
            </h2>
            <p>
              Ne copiez-collez jamais les tableaux bruts de sortie de SPSS ! Ils sont illisibles. Vous devez les retraiter pour qu'ils soient esthétiques et lisibles, en suivant les normes APA (American Psychological Association).
            </p>
            <p>
              Chaque graphique doit avoir un titre, une légende, et surtout, un commentaire en dessous. Un graphique ne parle jamais seul. Votre rôle est de prendre le lecteur par la main : <em>"Comme nous pouvons le voir sur la figure 3, il existe une corrélation forte entre..."</em>.
            </p>

            <h2 id="aide" className="flex items-center gap-3 text-3xl mt-16 mb-8 text-primary-700">
              <Database className="w-8 h-8" />
              5. Déléguer l'analyse statistique
            </h2>
            <p>
              Soyons honnêtes : les statistiques sont une compétence à part entière. Beaucoup d'étudiants brillants en littérature ou en droit se retrouvent bloqués face à un test de Student ou une ACP (Analyse en Composantes Principales).
            </p>
            <p>
              C'est là que nous intervenons. Nos statisticiens peuvent :
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
               <li>Nettoyer votre base Excel.</li>
               <li>Choisir le bon test statistique (celui qui validera votre hypothèse).</li>
               <li>Exécuter le traitement sous SPSS ou R.</li>
               <li>Rédiger l'interprétation complète des résultats, prête à être insérée dans votre mémoire.</li>
            </ul>

            </article>
          </div>

          {/* Sidebar */}
          <div className="lg:w-1/4 hidden lg:block">
            <div className="sticky top-32 space-y-8">
              
              {/* Table of Contents */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2 text-sm uppercase tracking-wider border-b border-slate-100 pb-2">
                  <Table className="w-4 h-4 text-primary-600" /> Sommaire
                </h3>
                <nav className="space-y-3">
                  <button onClick={() => scrollToSection('quantitative')} className="text-sm text-slate-600 hover:text-primary-600 transition-colors block text-left w-full hover:translate-x-1 duration-200">1. Analyse Quantitative</button>
                  <button onClick={() => scrollToSection('qualitative')} className="text-sm text-slate-600 hover:text-primary-600 transition-colors block text-left w-full hover:translate-x-1 duration-200">2. Analyse Qualitative</button>
                  <button onClick={() => scrollToSection('nettoyage')} className="text-sm text-slate-600 hover:text-primary-600 transition-colors block text-left w-full hover:translate-x-1 duration-200">3. Nettoyage Données</button>
                  <button onClick={() => scrollToSection('presentation')} className="text-sm text-slate-600 hover:text-primary-600 transition-colors block text-left w-full hover:translate-x-1 duration-200">4. Présentation Résultats</button>
                  <button onClick={() => scrollToSection('aide')} className="text-sm text-slate-600 hover:text-primary-600 transition-colors block text-left w-full hover:translate-x-1 duration-200">5. Aide Statistique</button>
                </nav>
              </div>

              {/* CTA Card Premium */}
              <div className="bg-slate-900 rounded-2xl p-6 text-center shadow-xl border border-slate-800 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-green-500 rounded-full mix-blend-overlay filter blur-3xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
                
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calculator className="w-6 h-6 text-green-400" />
                  </div>
                  <h3 className="font-bold text-white text-xl mb-3">SOS Statistiques ?</h3>
                  <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                    Ne perdez pas des semaines à comprendre SPSS. Nos experts traitent vos données en 48h.
                  </p>
                  <button 
                    onClick={() => {
                      const devis = document.getElementById('devis');
                      if(devis) devis.scrollIntoView({behavior: 'smooth'});
                    }}
                    className="w-full bg-primary-600 text-white font-bold py-3 rounded-xl hover:bg-primary-700 transition-all shadow-lg active:scale-95"
                  >
                    Commander
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClusterAnalyse;