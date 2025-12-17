import React from 'react';
import { BookOpen, CheckCircle, ArrowRight, PenTool, Layout, Search, Calendar, Shield, Bookmark, AlertTriangle, Lightbulb, UserCheck, ArrowLeft } from 'lucide-react';

interface ClusterProps {
  onBack: () => void;
}

const ClusterMemoire: React.FC<ClusterProps> = ({ onBack }) => {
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

      {/* Hero Header avec Image de fond subtile */}
      <div className="relative bg-slate-900 text-white pt-24 pb-24 px-6 overflow-hidden">
        <div className="absolute inset-0 z-0">
           <img 
             src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=2000" 
             alt="Bibliothèque universitaire floue" 
             className="w-full h-full object-cover opacity-10"
           />
           <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 to-slate-900"></div>
        </div>
        
        <div className="container mx-auto max-w-5xl relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-primary-600/20 border border-primary-500/30 backdrop-blur-sm text-primary-200 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-8">
            <BookOpen className="w-4 h-4" />
            Guide complet gratuit
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-extrabold mb-8 leading-tight tracking-tight">
            Comment rédiger un mémoire universitaire de niveau Master ou Licence ?
          </h1>
          <p className="text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto font-light">
            La méthodologie pas à pas pour structurer, rédiger et valider votre mémoire de fin d'études avec les félicitations du jury.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-6 py-16">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Main Content */}
          <div className="lg:w-3/4">
            <article className="prose prose-lg prose-slate max-w-none prose-headings:font-display prose-headings:font-bold prose-headings:text-slate-900 prose-p:text-justify prose-a:text-primary-600 prose-a:no-underline hover:prose-a:underline prose-img:rounded-2xl prose-strong:text-slate-800">
              
              <p className="lead font-medium text-2xl text-slate-700 mb-10 border-l-4 border-primary-500 pl-6 italic">
                La rédaction d'un mémoire de Master 2 ou de Licence 3 représente souvent l'épreuve finale du parcours universitaire. Plus qu'un simple exercice de style, c'est la preuve de votre capacité à mener une réflexion complexe et structurée. Pourtant, 60% des étudiants se sentent démunis face à la page blanche. Ce guide a été conçu par nos Docteurs pour vous donner les clés de la réussite académique.
              </p>

              <h2 id="structure" className="flex items-center gap-3 text-3xl mt-16 mb-8 text-primary-700">
                <Layout className="w-8 h-8" />
                1. La structure canonique d'un mémoire
              </h2>
              <p>
                Qu'il s'agisse d'un mémoire de recherche ou d'un mémoire professionnel, l'architecture reste sensiblement la même. La clarté de votre plan témoigne de la clarté de votre pensée. Une structure bancale perdra immédiatement le lecteur (votre correcteur). Voici les piliers indispensables :
              </p>
              
              <div className="grid md:grid-cols-2 gap-6 my-8 not-prose">
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 shadow-sm">
                   <h4 className="font-bold text-slate-800 flex items-center gap-2 mb-3">
                     <span className="bg-primary-100 text-primary-700 w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
                     L'introduction
                   </h4>
                   <p className="text-sm text-slate-600">Elle représente 10% de la note. Elle doit définir le sujet, poser le contexte, énoncer la problématique et annoncer le plan.</p>
                </div>
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 shadow-sm">
                   <h4 className="font-bold text-slate-800 flex items-center gap-2 mb-3">
                     <span className="bg-primary-100 text-primary-700 w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
                     La revue de littérature
                   </h4>
                   <p className="text-sm text-slate-600">L'état de l'art. Qu'ont dit les auteurs avant vous ? Vous devez synthétiser les concepts clés théoriques.</p>
                </div>
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 shadow-sm">
                   <h4 className="font-bold text-slate-800 flex items-center gap-2 mb-3">
                     <span className="bg-primary-100 text-primary-700 w-8 h-8 rounded-full flex items-center justify-center text-sm">3</span>
                     La méthodologie
                   </h4>
                   <p className="text-sm text-slate-600">Comment avez-vous travaillé ? (Enquête terrain, analyse documentaire, échantillon...). Justifiez vos choix.</p>
                </div>
                <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 shadow-sm">
                   <h4 className="font-bold text-slate-800 flex items-center gap-2 mb-3">
                     <span className="bg-primary-100 text-primary-700 w-8 h-8 rounded-full flex items-center justify-center text-sm">4</span>
                     Résultats & Discussion
                   </h4>
                   <p className="text-sm text-slate-600">Le cœur de votre apport. Présentez vos données puis interprétez-les à la lumière de la théorie.</p>
                </div>
              </div>

              <h2 id="problematique" className="flex items-center gap-3 text-3xl mt-16 mb-8 text-primary-700">
                <Search className="w-8 h-8" />
                2. Trouver une problématique pertinente
              </h2>
              <p>
                C'est l'écueil principal. Beaucoup d'étudiants confondent "sujet" et "problématique". Le sujet est le thème général (ex: "Le stress au travail"). La problématique est l'angle d'attaque spécifique, la tension que vous allez explorer.
              </p>
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 my-8 rounded-r-lg">
                <div className="flex items-start gap-3">
                  <Lightbulb className="w-6 h-6 text-yellow-600 shrink-0 mt-1" />
                  <div>
                    <h4 className="font-bold text-yellow-800 text-lg m-0">La formule magique d'une bonne problématique</h4>
                    <p className="text-yellow-800 mt-2 mb-0">
                      Une bonne problématique ne se répond pas par "Oui" ou "Non". Elle commence souvent par : <br/>
                      <em>"Dans quelle mesure..."</em>, <em>"En quoi..."</em> ou <em>"Comment..."</em>.<br/>
                      <strong>Exemple :</strong> "Dans quelle mesure le télétravail reconfigure-t-il les rapports de hiérarchie dans les PME du secteur tertiaire ?"
                    </p>
                  </div>
                </div>
              </div>

              <h2 id="redaction" className="flex items-center gap-3 text-3xl mt-16 mb-8 text-primary-700">
                <PenTool className="w-8 h-8" />
                3. Le style académique : les codes à respecter
              </h2>
              <p>
                On n'écrit pas un mémoire comme on écrit un article de blog ou un roman. Le ton doit être <strong>neutre, objectif et distancié</strong>. 
              </p>
              <ul className="list-disc pl-6 space-y-2 text-slate-700">
                <li><strong>Bannissez le "Je" :</strong> Sauf exception (mémoire réflexif), utilisez le "Nous" de modestie ou des formes impersonnelles ("Il convient d'analyser...", "L'étude démontre que...").</li>
                <li><strong>Précision lexicale :</strong> Chaque terme technique doit être défini. Utilisez le vocabulaire propre à votre discipline.</li>
                <li><strong>Connecteurs logiques :</strong> Abusez des "Cependant", "Par ailleurs", "En conséquence". Ils structurent votre pensée et guident le lecteur.</li>
              </ul>

              <h2 id="plagiat" className="flex items-center gap-3 text-3xl mt-16 mb-8 text-primary-700">
                <Shield className="w-8 h-8" />
                4. Attention au plagiat (La zone rouge)
              </h2>
              <p>
                C'est le motif numéro un d'échec au mémoire. Avec les logiciels comme Turnitin ou Compilatio, le copier-coller est détecté en quelques secondes.
              </p>
              <div className="bg-red-50 border border-red-100 rounded-xl p-6 flex gap-4 items-start">
                 <AlertTriangle className="w-8 h-8 text-red-500 shrink-0" />
                 <div>
                   <h4 className="font-bold text-red-800 m-0 text-lg">La règle d'or</h4>
                   <p className="text-red-700 mt-2 m-0 text-sm">
                     Toute idée qui n'est pas de vous doit être sourcée. Si vous citez mot pour mot, mettez des guillemets. Si vous reformulez (paraphrase), indiquez tout de même l'auteur et l'année entre parenthèses. <strong>Mieux vaut trop de sources que pas assez.</strong>
                   </p>
                 </div>
              </div>

              <h2 id="planning" className="flex items-center gap-3 text-3xl mt-16 mb-8 text-primary-700">
                <Calendar className="w-8 h-8" />
                5. Gérer son temps : le rétroplanning
              </h2>
              <p>
                Un mémoire de Master (80 pages) représente environ 400 heures de travail. Ne commettez pas l'erreur de commencer la rédaction deux semaines avant la date limite.
              </p>
              <p>
                <strong>La phase de finition est traître :</strong> la mise en page, la vérification de la bibliographie, la création du sommaire automatique et la relecture orthographique peuvent prendre une semaine complète à temps plein. Gardez-vous toujours une marge de sécurité.
              </p>

              <h2 id="aide" className="flex items-center gap-3 text-3xl mt-16 mb-8 text-primary-700">
                <UserCheck className="w-8 h-8" />
                6. Se faire accompagner : un atout décisif
              </h2>
              <p>
                Il n'y a aucune honte à demander de l'aide. Au contraire, savoir s'entourer est une preuve de maturité professionnelle. Si vous bloquez sur l'analyse statistique, si votre plan ne tient pas la route ou si vous n'arrivez simplement pas à rédiger, faire appel à un expert peut sauver votre année.
              </p>
              <p>
                Chez <strong>Rédaction Mémoire Express</strong>, nous mettons à votre disposition des Docteurs (PhD) de votre discipline pour vous coacher, relire ou rédiger des parties modèles de votre mémoire. C'est l'assurance d'un contenu original, pertinent et validé par des universitaires.
              </p>

            </article>
          </div>

          {/* Sidebar Sticky */}
          <div className="lg:w-1/4 hidden lg:block">
            <div className="sticky top-32 space-y-8">
              
              {/* Table of Contents */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2 text-sm uppercase tracking-wider border-b border-slate-100 pb-2">
                  <Bookmark className="w-4 h-4 text-primary-600" /> Dans ce guide
                </h3>
                <nav className="space-y-3">
                  <button onClick={() => scrollToSection('structure')} className="text-sm text-slate-600 hover:text-primary-600 transition-colors block text-left w-full hover:translate-x-1 duration-200">1. Structure du mémoire</button>
                  <button onClick={() => scrollToSection('problematique')} className="text-sm text-slate-600 hover:text-primary-600 transition-colors block text-left w-full hover:translate-x-1 duration-200">2. La problématique</button>
                  <button onClick={() => scrollToSection('redaction')} className="text-sm text-slate-600 hover:text-primary-600 transition-colors block text-left w-full hover:translate-x-1 duration-200">3. Le style académique</button>
                  <button onClick={() => scrollToSection('plagiat')} className="text-sm text-slate-600 hover:text-primary-600 transition-colors block text-left w-full hover:translate-x-1 duration-200">4. Éviter le plagiat</button>
                  <button onClick={() => scrollToSection('planning')} className="text-sm text-slate-600 hover:text-primary-600 transition-colors block text-left w-full hover:translate-x-1 duration-200">5. Gestion du temps</button>
                  <button onClick={() => scrollToSection('aide')} className="text-sm text-slate-600 hover:text-primary-600 transition-colors block text-left w-full hover:translate-x-1 duration-200">6. Se faire accompagner</button>
                </nav>
              </div>

              {/* CTA Card Premium */}
              <div className="bg-slate-900 rounded-2xl p-6 text-center shadow-xl border border-slate-800 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600 rounded-full mix-blend-overlay filter blur-3xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
                
                <div className="relative z-10">
                  <h3 className="font-bold text-white text-xl mb-3">Besoin d'un modèle ?</h3>
                  <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                    Nos experts peuvent rédiger un plan détaillé ou un chapitre exemple pour débloquer votre rédaction.
                  </p>
                  <button 
                    onClick={() => {
                      const devis = document.getElementById('devis');
                      if(devis) devis.scrollIntoView({behavior: 'smooth'});
                    }}
                    className="w-full bg-white text-slate-900 font-bold py-3 rounded-xl hover:bg-primary-50 transition-all shadow-lg active:scale-95"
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

export default ClusterMemoire;