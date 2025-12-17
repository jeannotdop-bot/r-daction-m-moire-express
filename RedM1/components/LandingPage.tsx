

import React, { useState, useEffect } from 'react';
import { ArrowLeft, CheckCircle, ChevronDown, ChevronUp, Star, ArrowRight } from 'lucide-react';
import { DisciplinePageData } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface LandingPageProps {
  data: DisciplinePageData;
  onBack: () => void;
  onOrder: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ data, onBack, onOrder }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [expandedFeature, setExpandedFeature] = useState<number | null>(null);

  // Correction du scroll : remonter en haut de page au chargement
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const toggleFeature = (index: number) => {
    setExpandedFeature(expandedFeature === index ? null : index);
  };

  return (
    <div className="bg-white font-sans selection:bg-primary-100 selection:text-primary-900 animate-fade-in-up pt-20">
      {/* Navigation Bar - Position sticky ajustée à top-20 (80px) pour être sous la navbar principale */}
      <div className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-20 z-40 shadow-sm transition-all">
        <div className="container mx-auto px-6 py-3 flex justify-between items-center">
           <button 
             onClick={onBack}
             className="group flex items-center gap-2 text-slate-500 hover:text-primary-600 transition-colors font-medium text-sm"
           >
             <div className="p-1 rounded-full group-hover:bg-primary-50 transition-colors">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
             </div>
           </button>
           <span className="text-xs font-bold uppercase tracking-widest text-primary-600 hidden md:block bg-primary-50 px-3 py-1 rounded-full">
             Expertise : {data.subtitle}
           </span>
           <button onClick={onOrder} className="md:hidden bg-primary-600 text-white text-xs font-bold px-4 py-2 rounded-full shadow-md">
             Devis
           </button>
        </div>
      </div>

      {/* Hero Section - Hauteur réduite et optimisée */}
      <div className="relative pt-8 pb-16 lg:pt-12 lg:pb-24 flex items-center justify-center overflow-hidden bg-slate-900">
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1 }}
            animate={{ scale: 1.1 }}
            transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
            src={data.heroImage} 
            alt={data.title} 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/70 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 to-transparent"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "out" }}
          >
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 backdrop-blur-md rounded-full px-4 py-1.5 text-white text-xs font-bold uppercase tracking-wider mb-4 shadow-lg">
              <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
              Service premium • {data.subtitle}
            </div>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-display font-extrabold text-white mb-3 leading-tight drop-shadow-2xl">
              {data.title}
            </h1>
            <p className="text-sm md:text-base text-slate-300 mb-2 leading-relaxed font-light max-w-2xl mx-auto drop-shadow-md">
              {data.description}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Features Grid - Expandable Accordion Checklist - Increased Font Size */}
      <section className="bg-white relative px-6 z-20 -mt-8 mb-8">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {data.features.map((feature, idx) => (
              <motion.div 
                key={idx} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`bg-white rounded-xl shadow-lg shadow-slate-200/50 border transition-all duration-300 overflow-hidden cursor-pointer group ${expandedFeature === idx ? 'border-primary-500 ring-2 ring-primary-100' : 'border-slate-100 hover:border-primary-200'}`}
                onClick={() => toggleFeature(idx)}
              >
                <div className="p-5 flex items-start justify-between gap-3">
                   <div className="flex items-start gap-3">
                      <div className={`p-1.5 rounded-lg shrink-0 transition-colors mt-0.5 ${expandedFeature === idx ? 'bg-primary-100' : 'bg-green-50 group-hover:bg-green-100'}`}>
                        <CheckCircle className={`w-5 h-5 ${expandedFeature === idx ? 'text-primary-600' : 'text-green-600'}`} />
                      </div>
                      <p className="font-bold text-slate-800 text-lg leading-tight pt-0.5">{feature.title}</p>
                   </div>
                   <div className="pt-1">
                      {expandedFeature === idx ? (
                         <ChevronUp className="w-5 h-5 text-primary-500" />
                      ) : (
                         <ChevronDown className="w-5 h-5 text-slate-300 group-hover:text-primary-500 transition-colors" />
                      )}
                   </div>
                </div>
                
                <AnimatePresence>
                  {expandedFeature === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                       <div className="px-5 pb-5 pt-0">
                          <div className="border-t border-slate-100 pt-3">
                             <p className="text-slate-700 text-sm md:text-base leading-relaxed text-justify">
                               {feature.description}
                             </p>
                          </div>
                       </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Content (Why) - Full Width Centered */}
      <section id="details" className="py-10 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold font-display text-slate-900 mb-8 text-center">
              {data.particularityTitle}
            </h2>
            <div 
              className="text-justify prose prose-slate max-w-none prose-headings:font-display prose-headings:font-bold prose-headings:text-slate-900 prose-p:text-slate-700 prose-p:leading-relaxed prose-p:text-justify prose-p:mb-6 prose-strong:text-slate-900 prose-strong:font-bold prose-strong:block prose-strong:mb-2 bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-slate-100"
              dangerouslySetInnerHTML={{ __html: data.detailedWhy }}
            />
          </div>
        </div>
      </section>

      {/* Specific FAQ */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-10">
            <span className="text-primary-600 font-bold tracking-wider text-xs uppercase mb-2 block">Vos interrogations</span>
            <h2 className="text-2xl md:text-3xl font-bold font-display text-slate-900 mb-3">
              Questions fréquentes
            </h2>
            <p className="text-slate-500 text-sm">Tout ce que vous devez savoir sur notre accompagnement en {data.subtitle.toLowerCase()}.</p>
          </div>

          <div className="space-y-3">
            {data.faq.map((item, index) => (
              <div key={index} className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50/50 hover:bg-white transition-all duration-300 hover:shadow-md hover:border-primary-100">
                <button 
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-bold text-slate-800 text-base md:text-lg pr-6">{item.question}</span>
                  <div className={`p-1.5 rounded-full transition-colors ${openFaqIndex === index ? 'bg-primary-100 text-primary-600' : 'bg-slate-100 text-slate-400'}`}>
                    {openFaqIndex === index ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </div>
                </button>
                <AnimatePresence>
                  {openFaqIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-5 pb-5 pt-0 text-slate-600 leading-relaxed text-justify text-base border-t border-slate-100/50 mt-2">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section at Bottom */}
      <section className="py-12 bg-primary-50 border-t border-primary-100">
         <div className="container mx-auto px-6 max-w-4xl text-center">
            <h3 className="text-2xl font-bold text-slate-900 mb-4 font-display">
              Besoin d'aide pour votre mémoire en {data.subtitle.toLowerCase()} ?
            </h3>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed max-w-2xl mx-auto">
              Nos experts sont prêts à intervenir. Remplissez le formulaire de devis pour une estimation gratuite et confidentielle.
            </p>
            <a 
              href="https://wa.me/33780932202"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg shadow-primary-200 transition-all transform hover:-translate-y-1 group"
            >
              <span>Contactez un expert en {data.subtitle.toLowerCase()}</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <p className="text-sm text-slate-500 mt-4 font-medium">
              Réponse sous 2h • Confidentialité 100%
            </p>
         </div>
      </section>
    </div>
  );
};

export default LandingPage;
