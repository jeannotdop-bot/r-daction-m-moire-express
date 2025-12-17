
import React from 'react';
import { GraduationCap, ArrowRight, FileText, Brain, PenTool, CheckCircle, Users, BookMarked, Quote, Zap, Award, ArrowLeft } from 'lucide-react';

interface ClusterProps {
  onBack: () => void;
}

const ClusterThese: React.FC<ClusterProps> = ({ onBack }) => {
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
             src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=2000" 
             alt="Doctorant travaillant sur sa thèse" 
             className="w-full h-full object-cover opacity-10"
           />
           <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 to-slate-900"></div>
        </div>

        <div className="container mx-auto max-w-5xl relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-primary-600/20 border border-primary-500/30 backdrop-blur-sm text-primary-200 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-8">
            <GraduationCap className="w-4 h-4" />
            Niveau Doctorat (PhD)
          </div>
          <h1 className="text-4xl md:text-6xl font-display font-extrabold mb-8 leading-tight tracking-tight">
            Le guide ultime pour réussir sa thèse de doctorat
          </h1>
          <p className="text-xl text-slate-300 leading-relaxed max-w-3xl mx-auto font-light">
            De la proposition de sujet à la défense publique : maîtrisez les codes de la recherche scientifique de haut niveau et assurez votre titre de Docteur.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-6 py-16">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Main Content */}
          <div className="lg:w-3/4">
             <article className="prose prose-lg prose-slate max-w-none prose-headings:font-display prose-headings:font-bold prose-headings:text-slate-900 prose-p:text-justify prose-a:text-primary-600 prose-a:no-underline hover:prose-a:underline prose-img:rounded-2xl prose-strong:text-slate-800">
            
            <p className="lead font-medium text-2xl text-slate-700 mb-10 border-l-4 border-primary-500 pl-6 italic">
              La thèse de doctorat n'est pas un "super-mémoire". C'est un travail de recherche original, inédit, qui doit apporter une contribution significative à la connaissance universelle. C'est un marathon intellectuel de 3 à 5 ans qui demande une endurance hors norme, une rigueur absolue et une passion dévorante. Voici comment survivre et briller lors de ce parcours.
            </p>

            <h2 id="sujet" className="flex items-center gap-3 text-3xl mt-16 mb-8 text-primary-700">
              <Brain className="w-8 h-8" />
              1. Choisir et délimiter son sujet : la première pierre
            </h2>
            <p>
              Le choix du sujet est la décision la plus critique de votre doctorat. Un mauvais sujet peut vous bloquer pendant des années. Il doit répondre à trois critères simultanés :
            </p>
            <ul className="list-none pl-0 space-y-4 my-8">
               <li className="flex gap-4 items-start bg-slate-50 p-4 rounded-lg border border-slate-100">
                 <div className="bg-green-100 p-2 rounded-full text-green-600 mt-1"><CheckCircle className="w-5 h-5"/></div>
                 <div>
                   <strong className="block text-slate-900 text-lg mb-1">La passion personnelle</strong>
                   <span className="text-slate-600 text-sm">Vous allez vivre avec ce sujet jour et nuit. Si vous ne l'aimez pas viscéralement, vous abandonnerez.</span>
                 </div>
               </li>
               <li className="flex gap-4 items-start bg-slate-50 p-4 rounded-lg border border-slate-100">
                 <div className="bg-green-100 p-2 rounded-full text-green-600 mt-1"><CheckCircle className="w-5 h-5"/></div>
                 <div>
                   <strong className="block text-slate-900 text-lg mb-1">La pertinence scientifique (Le "Gap")</strong>
                   <span className="text-slate-600 text-sm">Votre thèse doit combler un vide. Qu'est-ce qui n'a pas encore été dit ? Quelle zone d'ombre persiste dans la littérature ?</span>
                 </div>
               </li>
               <li className="flex gap-4 items-start bg-slate-50 p-4 rounded-lg border border-slate-100">
                 <div className="bg-green-100 p-2 rounded-full text-green-600 mt-1"><CheckCircle className="w-5 h-5"/></div>
                 <div>
                   <strong className="block text-slate-900 text-lg mb-1">La faisabilité</strong>
                   <span className="text-slate-600 text-sm">Avez-vous accès aux terrains ? Aux archives ? Aux données ? Un sujet fascinant mais impossible à documenter est un piège.</span>
                 </div>
               </li>
            </ul>

            <h2 id="manuscrit" className="flex items-center gap-3 text-3xl mt-16 mb-8 text-primary-700">
              <FileText className="w-8 h-8" />
              2. La rédaction du manuscrit : un défi d'écriture
            </h2>
            <p>
              Un manuscrit de thèse oscille généralement entre 250 et 500 pages (hors annexes) en sciences humaines, un peu moins en sciences dures mais avec une densité technique extrême. L'écriture scientifique n'est pas littéraire, elle est fonctionnelle et précise.
            </p>
            <div className="grid md:grid-cols-2 gap-8 my-8">
               <div>
                  <h4 className="font-bold text-slate-800 mb-2">Structure logique implacable</h4>
                  <p className="text-sm text-slate-600">Tout doit s'enchaîner. L'introduction mène à l'état de l'art, qui justifie la méthodologie, qui produit des résultats, qui sont discutés. Aucune partie n'est isolée.</p>
               </div>
               <div>
                  <h4 className="font-bold text-slate-800 mb-2">Précision terminologique</h4>
                  <p className="text-sm text-slate-600">En thèse, chaque mot compte. Vous ne pouvez pas utiliser "entreprise", "firme" et "société" comme synonymes sans les avoir définis.</p>
               </div>
            </div>

            <h2 id="publication" className="flex items-center gap-3 text-3xl mt-16 mb-8 text-primary-700">
              <PenTool className="w-8 h-8" />
              3. Publish or Perish : la stratégie de publication
            </h2>
            <p>
              Aujourd'hui, il est devenu très difficile de soutenir une thèse sans avoir publié au moins un ou deux articles dans des revues à comité de lecture (rankées CNRS ou FNEGE). La "thèse sur travaux" (compilation d'articles) devient d'ailleurs la norme dans de nombreuses disciplines comme l'économie ou la biologie.
            </p>
            <p>
              <strong>Notre conseil :</strong> Ne gardez pas vos résultats pour la fin. Essayez de publier des résultats intermédiaires dès la 2ème année. Cela rassure votre directeur et crédibilise votre dossier pour la qualification future.
            </p>

            <h2 id="soutenance" className="flex items-center gap-3 text-3xl mt-16 mb-8 text-primary-700">
              <Users className="w-8 h-8" />
              4. La soutenance : le rituel final
            </h2>
            <p>
              C'est le sommet de la montagne. Vous allez défendre 3 à 5 ans de vie devant un jury de pairs. La présentation dure généralement 45 minutes, suivie d'une séance de questions-réponses qui peut durer des heures.
            </p>
            <blockquote className="border-l-4 border-slate-900 pl-6 py-2 my-8 italic text-slate-700 bg-slate-50 rounded-r-lg">
               "La soutenance n'est pas un résumé de la thèse. C'est une prise de recul. Vous devez expliquer votre cheminement, vos choix, et surtout, votre apport original à la science."
            </blockquote>

            <h2 id="aide" className="flex items-center gap-3 text-3xl mt-16 mb-8 text-primary-700">
              <Award className="w-8 h-8" />
              5. L'accompagnement doctoral (Coaching PhD)
            </h2>
            <p>
              Le principal ennemi du doctorant est l'isolement. Beaucoup abandonnent (près de 40% en SHS !) par découragement. Se faire accompagner n'est pas tricher, c'est sécuriser son parcours.
            </p>
            <p>
              Chez <strong>Rédaction Mémoire Express</strong>, nous avons une équipe dédiée exclusivement aux doctorants. Ce sont eux-mêmes des Docteurs confirmés. Ils peuvent intervenir sur :
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-700">
               <li>La relecture critique de chapitres.</li>
               <li>L'analyse statistique complexe (modèles économétriques, équations structurelles).</li>
               <li>La mise aux normes bibliographiques (Zotero, EndNote).</li>
               <li>La préparation orale de la soutenance (slides, posture, Q&A).</li>
            </ul>

            </article>
          </div>

          {/* Sidebar */}
          <div className="lg:w-1/4 hidden lg:block">
            <div className="sticky top-32 space-y-8">
              
              {/* Table of Contents */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-slate-800 mb-6 flex items-center gap-2 text-sm uppercase tracking-wider border-b border-slate-100 pb-2">
                  <BookMarked className="w-4 h-4 text-primary-600" /> Sommaire
                </h3>
                <nav className="space-y-3">
                  <button onClick={() => scrollToSection('sujet')} className="text-sm text-slate-600 hover:text-primary-600 transition-colors block text-left w-full hover:translate-x-1 duration-200">1. Choix du sujet</button>
                  <button onClick={() => scrollToSection('manuscrit')} className="text-sm text-slate-600 hover:text-primary-600 transition-colors block text-left w-full hover:translate-x-1 duration-200">2. Le manuscrit</button>
                  <button onClick={() => scrollToSection('publication')} className="text-sm text-slate-600 hover:text-primary-600 transition-colors block text-left w-full hover:translate-x-1 duration-200">3. Publications</button>
                  <button onClick={() => scrollToSection('soutenance')} className="text-sm text-slate-600 hover:text-primary-600 transition-colors block text-left w-full hover:translate-x-1 duration-200">4. La soutenance</button>
                  <button onClick={() => scrollToSection('aide')} className="text-sm text-slate-600 hover:text-primary-600 transition-colors block text-left w-full hover:translate-x-1 duration-200">5. Coaching PhD</button>
                </nav>
              </div>

              {/* CTA Card Premium */}
              <div className="bg-slate-900 rounded-2xl p-6 text-center shadow-xl border border-slate-800 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500 rounded-full mix-blend-overlay filter blur-3xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
                
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Zap className="w-6 h-6 text-yellow-400" />
                  </div>
                  <h3 className="font-bold text-white text-xl mb-3">Besoin d'un expert PhD ?</h3>
                  <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                    Déléguez certaines parties techniques ou la relecture finale à un Docteur de votre discipline. Confidentialité 100%.
                  </p>
                  <button 
                    onClick={() => {
                      const devis = document.getElementById('devis');
                      if(devis) devis.scrollIntoView({behavior: 'smooth'});
                    }}
                    className="w-full bg-primary-600 text-white font-bold py-3 rounded-xl hover:bg-primary-700 transition-all shadow-lg active:scale-95"
                  >
                    Contacter un Docteur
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

export default ClusterThese;
