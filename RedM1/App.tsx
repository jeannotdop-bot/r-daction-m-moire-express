

import React, { useState, useEffect, useRef } from 'react';
import { 
  Check, Star, Shield, Award, 
  BarChart, FileText, PenTool, GraduationCap, ChevronRight, Menu, X, ArrowRight, Quote, Phone, Mail, Search, Edit3, Layout, BookOpen, Plus, Minus, Briefcase, Facebook, Linkedin, Instagram, Cookie, Clock, Map, Zap, FileCheck, Lock, Users, Target, Heart, Eye, Scale, Briefcase as BriefcaseIcon, Brain, ArrowLeft, RefreshCw, BrainCircuit, GraduationCap as GradCap
} from 'lucide-react';
import { motion, AnimatePresence, useInView, useSpring, useMotionValue, useTransform } from 'framer-motion';
import QuoteForm from './components/QuoteForm';
import FloatingCalculator from './components/FloatingCalculator';
import { EXPERTS, TESTIMONIALS, PRICING_CARDS, DISCIPLINES, FAQ_ITEMS, BLOG_POSTS, LEGAL_MENTIONS, TERMS_CONDITIONS, PRIVACY_POLICY, SITEMAP, DISCIPLINE_PAGES } from './constants';
import { DisciplinePageData } from './types';

// Static imports to prevent "Failed to fetch dynamically imported module" errors
import Chatbot from './components/Chatbot';
import BlogPost from './components/BlogPost';
import ClusterMemoire from './components/ClusterMemoire';
import ClusterThese from './components/ClusterThese';
import ClusterAnalyse from './components/ClusterAnalyse';
import LandingPage from './components/LandingPage';

// --- COMPOSANT LOGO ---
const Logo = ({ variant = 'dark' }: { variant?: 'dark' | 'light' }) => {
  const textColor = variant === 'dark' ? 'text-slate-800' : 'text-white';
  const accentColor = variant === 'dark' ? 'text-primary-600' : 'text-primary-400';
  const iconColor = variant === 'dark' ? '#1e293b' : '#ffffff';
  const featherColor = '#2563eb'; 

  return (
    <div className="flex items-center gap-3 select-none">
      <div className="relative w-14 h-14 flex items-center justify-center">
        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm" aria-hidden="true">
          <path d="M15 45 C15 45 30 45 48 55 L48 80 C30 70 15 70 15 70 V45 Z" fill={variant === 'dark' ? '#f1f5f9' : '#334155'} stroke={iconColor} strokeWidth="2" strokeLinejoin="round"/>
          <path d="M85 45 C85 45 70 45 52 55 L52 80 C70 70 85 70 85 70 V45 Z" fill={variant === 'dark' ? '#f1f5f9' : '#334155'} stroke={iconColor} strokeWidth="2" strokeLinejoin="round"/>
          <path d="M50 55 V 80" stroke={iconColor} strokeWidth="2" />
          <path d="M50 10 L80 25 L50 40 L20 25 L50 10 Z" fill={variant === 'dark' ? '#1e293b' : '#1e40af'} stroke={iconColor} strokeWidth="2" strokeLinejoin="round"/>
          <path d="M50 25 L40 35" stroke="#f59e0b" strokeWidth="2" />
          <circle cx="40" cy="35" r="3" fill="#f59e0b" />
        </svg>
      </div>
      <div className="flex flex-col justify-center items-start leading-[1.1]">
        <span className={`text-xs md:text-sm font-display font-bold ${textColor}`}>Rédaction</span>
        <span className={`text-xs md:text-sm font-display font-bold ${textColor}`}>Mémoire</span>
        <span className={`text-sm md:text-base font-display font-extrabold ${accentColor} tracking-wide`}>EXPRESS</span>
      </div>
    </div>
  );
};

// --- MODAL LEGAL ---
const LegalModal = ({ title, content, onClose }: { title: string, content: string, onClose: () => void }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in-up">
      <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[80vh] flex flex-col shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <h3 className="text-xl font-bold text-slate-800">{title}</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6 overflow-y-auto prose prose-sm max-w-none text-slate-600" dangerouslySetInnerHTML={{ __html: content }} />
      </div>
    </div>
  );
};

// --- BOUTON RETOUR NAV ---
const BackToHomeButton = ({ onClick }: { onClick: () => void }) => (
  <div className="container mx-auto px-4 lg:px-6 mb-6">
    <button 
      onClick={onClick}
      className="w-12 h-12 flex items-center justify-center bg-white hover:bg-primary-50 rounded-full border border-slate-200 hover:border-primary-200 shadow-sm transition-all group"
      aria-label="Retour au menu"
    >
      <ArrowLeft className="w-6 h-6 text-slate-600 group-hover:text-primary-600 transition-colors" />
    </button>
  </div>
);

type ViewType = 'home' | 'about' | 'services' | 'experts' | 'blog' | 'faq' | 'contact' | 'blog-post' | 'cluster-memoire' | 'cluster-these' | 'cluster-analyse' | 'landing-page';

const App: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quoteDefaults, setQuoteDefaults] = useState<{ type: string; pages?: number } | null>(null);
  const [faqOpenIndex, setFaqOpenIndex] = useState<number | null>(null);
  const [currentView, setCurrentView] = useState<ViewType>('home');
  const [selectedPostId, setSelectedPostId] = useState<number | null>(null);
  const [selectedDisciplineData, setSelectedDisciplineData] = useState<DisciplinePageData | null>(null);
  const [activeModal, setActiveModal] = useState<{ title: string, content: string } | null>(null);
  const [cookieConsent, setCookieConsent] = useState<'accepted' | 'refused' | null>(null);
  const [showPromo, setShowPromo] = useState(false);
  
  // Blog navigation history stack to handle internal links back navigation
  const [blogHistory, setBlogHistory] = useState<number[]>([]);

  useEffect(() => {
    const consent = localStorage.getItem('rme_cookie_consent');
    if (consent) setCookieConsent(consent as 'accepted' | 'refused');

    // Promo Popup Timer (5 seconds)
    const timer = setTimeout(() => {
      setShowPromo(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen || activeModal) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
  }, [mobileMenuOpen, activeModal]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView, selectedPostId]);

  const handleCookieConsent = (choice: 'accepted' | 'refused') => {
    setCookieConsent(choice);
    localStorage.setItem('rme_cookie_consent', choice);
  };

  const navigateToView = (view: ViewType) => {
    // Reset blog history when leaving blog context
    if (view !== 'blog-post') {
      setBlogHistory([]);
    }
    setCurrentView(view);
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const handleSearch = (term: string) => {
    const t = term.toLowerCase();
    if (t.includes('tarif') || t.includes('prix')) navigateToView('services'); 
    else if (t.includes('contact') || t.includes('devis')) navigateToView('contact');
    else if (t.includes('expert')) navigateToView('experts');
    else if (t.includes('propos') || t.includes('sommes')) navigateToView('about');
    else if (t.includes('faq') || t.includes('question')) navigateToView('faq');
    else if (t.includes('service')) navigateToView('services');
    else if (t.includes('blog') || t.includes('article')) navigateToView('blog');
  };

  const toggleFaq = (index: number) => setFaqOpenIndex(faqOpenIndex === index ? null : index);

  const handleQuoteRequest = (serviceName: string, pages?: number) => {
    setQuoteDefaults({ type: serviceName, pages });
    navigateToView('contact');
  };

  const handleOpenBlogPost = (id: number) => {
    setBlogHistory([]); // Reset history when opening a fresh post from list
    setSelectedPostId(id);
    setCurrentView('blog-post');
  };

  const handleNavigateToPost = (id: number) => {
    if (selectedPostId) {
      setBlogHistory(prev => [...prev, selectedPostId]);
    }
    setSelectedPostId(id);
    window.scrollTo(0, 0);
  };

  const handleBlogBack = () => {
    if (blogHistory.length > 0) {
      const previousId = blogHistory[blogHistory.length - 1];
      setBlogHistory(prev => prev.slice(0, -1));
      setSelectedPostId(previousId);
    } else {
      navigateToView('blog');
    }
  };

  const handleBackToGuides = () => navigateToView('home');
  
  const handleBackFromLanding = () => {
    setCurrentView('home');
    setMobileMenuOpen(false);
    setTimeout(() => {
        const element = document.getElementById('poles-excellence');
        if (element) {
             const headerOffset = 100;
             const elementPosition = element.getBoundingClientRect().top;
             const offsetPosition = elementPosition + window.scrollY - headerOffset;
             window.scrollTo({
               top: offsetPosition,
               behavior: "smooth"
             });
        }
    }, 50);
  };

  const handleDisciplineClick = (disciplineName: string) => {
    const matchingPage = DISCIPLINE_PAGES.find(page => disciplineName.toLowerCase().includes(page.subtitle.toLowerCase()));
    if (matchingPage) {
      setSelectedDisciplineData(matchingPage);
      setCurrentView('landing-page');
    } else {
      setQuoteDefaults({ type: "Rédaction de mémoire de master", pages: 50 });
      navigateToView('contact');
    }
  };

  const handleSpecialtyClick = (slug: string) => {
    const page = DISCIPLINE_PAGES.find(p => p.slug === slug);
    if (page) {
      setSelectedDisciplineData(page);
      setCurrentView('landing-page');
    }
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.6 }
  };

  const carouselTestimonials = [...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS];
  const currentPost = BLOG_POSTS.find(p => p.id === selectedPostId) || BLOG_POSTS[0];
  const redactionServices = PRICING_CARDS.filter(p => p.price !== "Sur devis");
  const expertServices = PRICING_CARDS.filter(p => p.price === "Sur devis");

  /* --- SUB-COMPONENTS FOR REUSABILITY --- */

  const HeroSection = () => (
    <section id="root" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-900">
      {/* Background Image inspirante - Opacité augmentée pour lisibilité */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=2000" 
          alt="Bibliothèque universitaire prestigieuse et inspirante" 
          className="w-full h-full object-cover opacity-20" 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/95 via-slate-900/90 to-slate-900/80"></div>
      </div>

      <div className="container mx-auto px-4 lg:px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex flex-col items-center gap-4 mb-8">
               <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full shadow-lg text-white text-xs md:text-sm font-semibold">
                 <span className="relative flex h-3 w-3"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span><span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span></span>
                 Aide à la rédaction disponible 24/7
               </div>
            </div>
            
            <h1 className="text-3xl lg:text-6xl font-display font-bold leading-tight text-white mb-6 drop-shadow-2xl">
              Bienvenue chez Rédaction Mémoire <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-200">Express</span><br />
              <span className="text-2xl lg:text-4xl text-slate-200 font-medium block mt-4">Votre partenaire de réussite académique.</span>
            </h1>
            
            <h2 className="text-lg md:text-xl font-medium text-slate-100 leading-relaxed max-w-3xl mx-auto mb-6 drop-shadow-lg bg-black/20 backdrop-blur-sm p-4 rounded-xl border border-white/10">
              Besoin d'aide pour rédiger un mémoire, une thèse de doctorat ou un rapport de stage ? Nous transformons vos idées en écrits académiques d'excellence, 100% humains et sans plagiat.
            </h2>
          </motion.div>
        </div>
      </div>
    </section>
  );

  const AboutSection = () => (
    <section id="a-propos" className="py-10 bg-white">
       <div className="container mx-auto px-4 lg:px-6">
          <div className="max-w-4xl mx-auto text-center">
             <h2 className="text-3xl lg:text-5xl font-display font-bold text-slate-800 mb-8">Qui sommes-nous ?</h2>
             <div className="bg-primary-50 rounded-2xl p-8 md:p-12 shadow-sm relative overflow-hidden">
                <p className="text-lg md:text-xl text-slate-700 leading-relaxed font-medium relative z-10 text-justify">
                  Rédaction Mémoire Express est un service créé pour devenir votre partenaire essentiel de réussite académique. Notre mission principale est de fournir un soutien fiable et spécialisé à tous les étudiants de l'enseignement supérieur. Nous sommes fiers d'aider les futurs diplômés dans la réalisation de leur mémoire final ou de leur thèse complexe. Notre engagement repose entièrement sur une éthique de travail irréprochable et un niveau d'excellence scientifique. Nous sommes là pour transformer vos idées de recherche en documents universitaires rigoureux.
                </p>
             </div>
          </div>
       </div>
    </section>
  );

  const TrustSection = () => (
    <section className="py-20 bg-slate-50 border-y border-slate-200">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-5xl font-display font-bold text-slate-800 mb-4">Pourquoi faire confiance à Rédaction Mémoire Express ?</h2>
          <p className="text-gray-600 text-lg">Votre réussite ne tolère aucune approximation. Voici nos 6 engagements fermes pour sécuriser votre diplôme.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Reason 1 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-slate-100 flex flex-col items-start group">
            <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors">
              <Clock className="w-8 h-8 text-primary-600 group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Respect strict des délais</h3>
            <p className="text-slate-600 leading-relaxed">
              La ponctualité est notre règle d'or. Nous livrons toujours vos travaux avant la date butoir fixée, vous laissant le temps de relire sereinement. Même pour les urgences en 48h.
            </p>
          </div>

          {/* Reason 2 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-slate-100 flex flex-col items-start group">
            <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors">
              <Shield className="w-8 h-8 text-primary-600 group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Anti-plagiat (Turnitin)</h3>
            <p className="text-slate-600 leading-relaxed">
              Zéro tolérance pour le copier-coller. Tous nos écrits sont vérifiés par les mêmes logiciels que vos universités (Turnitin, Compilatio) et nous vous fournissons le rapport de similarité.
            </p>
          </div>

          {/* Reason 3 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-slate-100 flex flex-col items-start group">
            <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors">
              <BrainCircuit className="w-8 h-8 text-primary-600 group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Détection IA (GPTZero)</h3>
            <p className="text-slate-600 leading-relaxed">
              Nous garantissons un contenu <strong>100% rédigé par des humains</strong>. Nous utilisons des outils de pointe comme GPTZero pour certifier que votre texte n'a pas été généré par une intelligence artificielle.
            </p>
          </div>

          {/* Reason 4 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-slate-100 flex flex-col items-start group">
            <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors">
              <GradCap className="w-8 h-8 text-primary-600 group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Expertise Doctorale</h3>
            <p className="text-slate-600 leading-relaxed">
              Pas d'étudiants inexpérimentés. Vos travaux sont confiés à des Docteurs (PhD) et des enseignants-chercheurs sélectionnés pour leur expertise pointue dans votre discipline spécifique.
            </p>
          </div>

          {/* Reason 5 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-slate-100 flex flex-col items-start group">
            <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors">
              <Lock className="w-8 h-8 text-primary-600 group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Confidentialité Totale</h3>
            <p className="text-slate-600 leading-relaxed">
              Votre anonymat est garanti contractuellement. Vos données personnelles et vos travaux ne sont jamais partagés. Vous restez l'unique propriétaire des droits d'auteur de votre document.
            </p>
          </div>

          {/* Reason 6 */}
          <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all border border-slate-100 flex flex-col items-start group">
            <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-600 transition-colors">
              <RefreshCw className="w-8 h-8 text-primary-600 group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Corrections Illimitées</h3>
            <p className="text-slate-600 leading-relaxed">
              Votre satisfaction avant tout. Nous procédons aux retouches nécessaires gratuitement jusqu'à validation finale, tant que les demandes respectent les consignes initiales du brief.
            </p>
          </div>
        </div>
      </div>
    </section>
  );

  const TestimonialsSection = () => (
    <section id="temoignages" className="py-24 bg-white overflow-hidden border-t border-slate-100">
       <div className="text-center max-w-3xl mx-auto mb-12 px-4">
          <h2 className="text-2xl lg:text-4xl font-bold font-display text-slate-800 mb-4">Ce que disent nos étudiants</h2>
          <p className="text-gray-600 text-lg">Découvrez les témoignages d'étudiants ayant validé leur diplôme grâce à notre aide.</p>
        </div>
        <div className="relative w-full">
          <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none"></div>
          <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none"></div>
          <div className="flex w-max animate-marquee gap-6">
            {carouselTestimonials.map((item, index) => (
              <div key={index} className="w-[300px] md:w-[350px] bg-slate-50 p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100 shrink-0">
                <div className="flex text-yellow-400 mb-4">{[...Array(5)].map((_, i) => (<Star key={i} className={`w-4 h-4 ${i < Math.floor(item.rating) ? 'fill-current' : 'text-gray-300'}`} />))}</div>
                <p className="text-gray-600 italic mb-6 leading-relaxed">"{item.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 font-bold">{item.name[0]}</div>
                  <div><h4 className="font-bold text-slate-800 text-sm">{item.name}</h4><p className="text-xs text-gray-500">{item.role}</p></div>
                </div>
              </div>
            ))}
          </div>
        </div>
    </section>
  );

  const FounderSection = () => (
    <section id="fondateur" className="py-20 bg-white border-t border-gray-100">
       <div className="container mx-auto px-4 lg:px-6 max-w-4xl text-center">
          <h2 className="text-2xl lg:text-4xl font-bold font-display text-slate-800 mb-8">Le mot du CEO</h2>
          <div className="bg-white p-6 md:p-12 rounded-2xl shadow-md border border-gray-100 relative overflow-hidden flex flex-col items-center">
              <div className="mb-6 text-primary-400"><Quote className="w-12 h-12" /></div>
              <div className="relative z-10">
                 <p className="text-gray-700 text-base md:text-lg leading-relaxed text-justify font-medium italic mb-6">
                   Je suis KOUAGOU Homère et j'ai fondé ce service pour répondre à un besoin réel des étudiants. J'ai constaté que beaucoup d'étudiants talentueux abandonnaient par manque de méthode. Nous avons mis en place une plateforme pour fournir une aide fiable et surtout éthique. Notre ambition n'est pas seulement de rédiger votre document, mais aussi de vous transmettre les bonnes pratiques. Nous sommes guidés par la valeur absolue de l'excellence dans chaque rapport de stage que nous finalisons. Mon engagement personnel assure que l'expertise reste le moteur de chaque projet. Je vous invite à explorer nos services et à nous laisser vous accompagner vers la réussite universitaire.
                 </p>
                 <div className="mt-12 flex flex-col justify-center items-center">
                    <div className="relative">
                      <span className="font-cursive text-4xl md:text-6xl text-slate-900 leading-none -rotate-2 block tracking-wide" style={{ fontFamily: 'Great Vibes' }}>Homère Kouagou</span>
                      <svg className="absolute -bottom-4 left-0 w-full h-8 text-slate-800" viewBox="0 0 200 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 10 Q 50 20, 100 5 T 195 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                    </div>
                    <span className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-6">Fondateur & CEO</span>
                 </div>
              </div>
          </div>
       </div>
    </section>
  );

  const ServicesSection = () => (
    <section id="services" className="bg-white relative py-10">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-5xl font-display font-bold text-slate-800 mb-4">Nos services de rédaction</h2>
          <p className="text-gray-600 text-lg">Du rapport de stage à la thèse de doctorat, nous couvrons tous les besoins académiques avec rigueur.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-24 auto-rows-fr">
          {[
            { 
              icon: PenTool, 
              title: "Rédaction mémoire licence", 
              desc: "Un accompagnement méthodologique complet pour valider votre Licence (L3). De la recherche bibliographique à la rédaction finale, nous garantissons un contenu académique rigoureux et sans plagiat." 
            },
            { 
              icon: GraduationCap, 
              title: "Rédaction mémoire master", 
              desc: "Expertise ciblée pour M1 et M2. Nous structurons votre pensée, approfondissons la recherche et assurons une analyse critique et une problématisation digne des plus grandes écoles." 
            },
            { 
              icon: BookOpen, 
              title: "Rédaction de thèse de doctorat", 
              desc: "Un partenariat de recherche sur le long terme. Nos docteurs vous assistent sur la revue de littérature, l'épistémologie et la rédaction d'un manuscrit de thèse publiable." 
            },
            { 
              icon: FileText, 
              title: "Rapport de stage", 
              desc: "Transformez votre expérience terrain en une analyse professionnelle percutante. Nous mettons en valeur vos missions et votre apport personnel à l'entreprise selon les codes académiques." 
            },
            { 
              icon: Briefcase, 
              title: "Rapport d'activités & VAE", 
              desc: "Valorisation des Acquis de l'Expérience (VAE) et rapports professionnels. Nous traduisons votre parcours en compétences académiques certifiables pour l'obtention de votre diplôme." 
            },
            { 
              icon: BarChart, 
              title: "Analyse de données (SPSS)", 
              desc: "Expertise statistique sous SPSS, R, Stata ou Excel. Nettoyage de base, tests d'hypothèses (corrélations, régressions) et interprétation littéraire des résultats chiffrés." 
            },
            { 
              icon: Map, 
              title: "Plan et problématique", 
              desc: "Ne partez pas à l'aveugle. Nous définissons une problématique percutante et un plan détaillé validable par votre directeur de mémoire pour sécuriser votre recherche." 
            },
            { 
              icon: Edit3, 
              title: "Correction et relecture", 
              desc: "Relecture approfondie par des correcteurs natifs. Correction orthographique, syntaxique, et réécriture académique pour un style fluide, soutenu et impactant." 
            }
          ].map((service, idx) => (
            <motion.div key={idx} variants={fadeInUp} initial="initial" whileInView="whileInView" viewport={{ once: true }} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col items-center text-center h-full">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-50 to-primary-100 rounded-full flex items-center justify-center mb-6 shadow-inner group-hover:from-primary-600 group-hover:to-primary-500 transition-all duration-300 shrink-0"><service.icon className="w-8 h-8 text-primary-600 group-hover:text-white transition-colors duration-300" /></div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 group-hover:text-primary-700 transition-colors leading-tight">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed text-lg text-justify">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );

  const PricingSection = () => (
    <section id="tarifs" className="py-10 bg-slate-50">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <h2 className="text-2xl lg:text-4xl font-bold font-display text-slate-800 mb-4">Nos tarifs transparents</h2>
          <p className="text-gray-600 text-lg leading-relaxed">Le coût dépend du niveau (Licence, Master, Doctorat) et du délai. Devis gratuit et immédiat.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl border-2 border-primary-500 overflow-hidden flex flex-col">
            <div className="bg-primary-500 p-6 text-white text-center"><h3 className="text-2xl font-bold font-display">Tarifs rédaction au mot/page</h3><p className="text-primary-100 text-sm mt-1">Prix fixes et sans surprise</p></div>
            <div className="p-6 flex-1 divide-y divide-gray-100">
              {redactionServices.map((tier, idx) => (
                <div key={idx} className="py-4 flex justify-between items-center group hover:bg-gray-50 transition-colors rounded-lg px-2">
                  <div><h4 className="font-bold text-slate-800 text-base md:text-lg">{tier.service.replace('Rédaction de ', '')}</h4><span className="text-xs text-primary-600 font-semibold bg-primary-50 px-2 py-0.5 rounded-full">{tier.level}</span></div>
                  <div className="text-right pl-2"><div className="text-xl md:text-2xl font-bold text-slate-900 whitespace-nowrap">{tier.price}</div><div className="text-xs text-gray-500">{tier.unit}</div></div>
                </div>
              ))}
            </div>
            <div className="p-6 bg-gray-50 text-center"><button onClick={() => navigateToView('contact')} className="w-full bg-slate-900 text-white font-bold py-3 rounded-xl hover:bg-slate-800 transition-all">Obtenir un devis immédiat</button></div>
          </div>
          <div className="bg-white rounded-3xl shadow-xl border-2 border-primary-500 overflow-hidden flex flex-col">
            <div className="bg-slate-900 p-6 text-white text-center"><h3 className="text-2xl font-bold font-display">Services experts & coaching</h3><p className="text-slate-400 text-sm mt-1">Accompagnement sur mesure</p></div>
            <div className="p-6 flex-1 divide-y divide-gray-100">
              {expertServices.map((tier, idx) => (
                <div key={idx} className="py-4 flex justify-between items-center group hover:bg-gray-50 transition-colors rounded-lg px-2">
                  <div><h4 className="font-bold text-slate-800 text-base md:text-lg">{tier.service}</h4><span className="text-xs text-slate-500 font-semibold bg-slate-100 px-2 py-0.5 rounded-full">{tier.level}</span></div>
                  <div className="text-right pl-2"><div className="text-lg md:text-xl font-bold text-slate-700 whitespace-nowrap">{tier.price}</div><div className="text-xs text-gray-500">Étude personnalisée</div></div>
                </div>
              ))}
            </div>
            <div className="p-6 bg-gray-50 text-center mt-auto"><button onClick={() => navigateToView('contact')} className="w-full bg-primary-600 text-white font-bold py-3 rounded-xl hover:bg-primary-700 transition-all">Contacter un expert</button></div>
          </div>
        </div>
      </div>
    </section>
  );

  const ExpertsSection = () => (
    <section id="experts" className="bg-white relative py-10">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-5xl font-display font-bold text-slate-800 mb-4">Nos experts rédacteurs</h2>
          <p className="text-gray-600 text-lg">Une équipe pluridisciplinaire diplômée des meilleures universités francophones.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {EXPERTS.map((expert) => (
            <motion.div key={expert.id} variants={fadeInUp} initial="initial" whileInView="whileInView" viewport={{ once: true }} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100">
              <div className="flex items-center gap-4 mb-4">
                <img src={expert.imageUrl} alt={`Expert ${expert.name} - ${expert.title}`} className="w-16 h-16 rounded-full object-cover border-2 border-primary-100" loading="lazy" />
                <div><h4 className="font-bold text-slate-800">{expert.name}</h4><div className="flex items-center text-yellow-400 text-sm"><Star className="w-4 h-4 fill-current" /><span className="ml-1 text-gray-600 font-medium">{expert.rating}/5</span></div></div>
              </div>
              <p className="text-xs font-semibold text-primary-600 mb-2 uppercase tracking-wide">{expert.title}</p>
              <div className="flex flex-wrap gap-2">{expert.specialties.map((spec, i) => (<span key={i} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-1 rounded-md">{spec}</span>))}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );

  const PolesSection = () => (
    <section id="poles-excellence" className="py-24 bg-slate-900 text-white relative overflow-hidden mt-16">
       <div className="absolute top-0 right-0 w-96 h-96 bg-primary-600 rounded-full mix-blend-overlay filter blur-[80px] opacity-20"></div>
       <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-overlay filter blur-[80px] opacity-20"></div>
       <div className="container mx-auto px-4 lg:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
             <span className="text-primary-400 font-bold tracking-wider text-sm uppercase mb-3 block">Rédaction spécialisée</span>
             <h2 className="text-3xl lg:text-5xl font-display font-bold mb-6">Nos pôles d'excellence</h2>
             <p className="text-slate-300 text-lg leading-relaxed">Chaque discipline possède ses propres codes. Nous avons créé des départements dédiés avec des docteurs spécialisés pour garantir la plus haute rigueur académique.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
             <div onClick={() => handleSpecialtyClick('droit')} className="group relative bg-slate-800 rounded-3xl overflow-hidden cursor-pointer hover:shadow-2xl hover:shadow-primary-900/50 transition-all duration-500 hover:-translate-y-2 border border-slate-700 hover:border-primary-500/50">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10"></div>
                <img src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800" alt="Droit" className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-80" />
                <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
                   <div className="bg-slate-700/80 backdrop-blur-sm p-3 rounded-xl inline-flex mb-4 group-hover:bg-primary-600 transition-colors"><Scale className="w-6 h-6 text-white" /></div>
                   <h3 className="text-2xl font-bold font-display mb-2 group-hover:text-primary-300 transition-colors">Pôle Juridique</h3>
                   <p className="text-slate-300 text-sm mb-6 line-clamp-2">Droit Civil, Pénal, Affaires, Public. Syllogisme et veille jurisprudentielle garantis par nos juristes.</p>
                   <span className="inline-flex items-center gap-2 text-white font-bold text-sm group-hover:gap-3 transition-all">Découvrir l'expertise <ArrowRight className="w-4 h-4" /></span>
                </div>
             </div>
             <div onClick={() => handleSpecialtyClick('economie-gestion')} className="group relative bg-slate-800 rounded-3xl overflow-hidden cursor-pointer hover:shadow-2xl hover:shadow-primary-900/50 transition-all duration-500 hover:-translate-y-2 border border-slate-700 hover:border-primary-500/50">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10"></div>
                <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800" alt="Économie" className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-80" />
                <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
                   <div className="bg-slate-700/80 backdrop-blur-sm p-3 rounded-xl inline-flex mb-4 group-hover:bg-primary-600 transition-colors"><BriefcaseIcon className="w-6 h-6 text-white" /></div>
                   <h3 className="text-2xl font-bold font-display mb-2 group-hover:text-primary-300 transition-colors">Pôle Éco & Gestion</h3>
                   <p className="text-slate-300 text-sm mb-6 line-clamp-2">Finance, Marketing, RH, Stratégie. Analyses statistiques (SPSS) et études de cas empiriques.</p>
                   <span className="inline-flex items-center gap-2 text-white font-bold text-sm group-hover:gap-3 transition-all">Découvrir l'expertise <ArrowRight className="w-4 h-4" /></span>
                </div>
             </div>
             <div onClick={() => handleSpecialtyClick('sciences-humaines')} className="group relative bg-slate-800 rounded-3xl overflow-hidden cursor-pointer hover:shadow-2xl hover:shadow-primary-900/50 transition-all duration-500 hover:-translate-y-2 border border-slate-700 hover:border-primary-500/50">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-10"></div>
                <img src="https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=800" alt="Sciences Humaines" className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-80" />
                <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
                   <div className="bg-slate-700/80 backdrop-blur-sm p-3 rounded-xl inline-flex mb-4 group-hover:bg-primary-600 transition-colors"><Brain className="w-6 h-6 text-white" /></div>
                   <h3 className="text-2xl font-bold font-display mb-2 group-hover:text-primary-300 transition-colors">Sciences Humaines</h3>
                   <p className="text-slate-300 text-sm mb-6 line-clamp-2">Sociologie, Psychologie, Histoire. Analyse qualitative, clinique et respect strict des normes APA.</p>
                   <span className="inline-flex items-center gap-2 text-white font-bold text-sm group-hover:gap-3 transition-all">Découvrir l'expertise <ArrowRight className="w-4 h-4" /></span>
                </div>
             </div>
          </div>
       </div>
    </section>
  );

  const BlogSection = () => (
    <section id="blog" className="bg-slate-50 py-10">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl lg:text-5xl font-display font-bold text-slate-800 mb-4">Blog : conseils rédaction & soutenance</h2>
          <p className="text-gray-600 text-lg">Retrouvez nos conseils méthodologiques, astuces anti-plagiat et guides de réussite.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
           {BLOG_POSTS.map((post) => (
             <div key={post.id} className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all group flex flex-col h-full cursor-pointer" onClick={() => handleOpenBlogPost(post.id)}>
               <div className="h-48 relative overflow-hidden shrink-0">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
               </div>
               <div className="p-6 flex flex-col flex-1">
                 <div className="flex items-center gap-2 mb-3 text-xs font-bold text-primary-600 uppercase tracking-wider"><span className="bg-primary-50 px-2 py-1 rounded">{post.category}</span><span className="text-gray-400">•</span><span>{post.readTime}</span></div>
                 <h3 className="text-xl font-bold text-slate-800 mb-3 leading-tight group-hover:text-primary-600 transition-colors">{post.title}</h3>
                 <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-1">{post.excerpt}</p>
                 <button className="text-primary-600 font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all mt-auto">Lire l'article <ArrowRight className="w-4 h-4" /></button>
               </div>
             </div>
           ))}
        </div>
      </div>
    </section>
  );

  const GuidesSection = () => (
    <section id="guides" className="py-20 bg-white border-t border-gray-100 mt-0">
       <div className="container mx-auto px-4 lg:px-6">
         <div className="text-center max-w-3xl mx-auto mb-16">
           <h2 className="text-2xl lg:text-4xl font-bold font-display text-slate-800 mb-4">Nos guides méthodologiques</h2>
           <p className="text-gray-600 text-lg">Consultez nos dossiers complets et gratuits pour réussir votre année universitaire.</p>
         </div>
         <div className="grid md:grid-cols-3 gap-8">
            <div onClick={() => setCurrentView('cluster-memoire')} className="group cursor-pointer relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 bg-white">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent z-10"></div>
              <img src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=600&h=800" alt="Guide Mémoire" className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
                <div className="bg-primary-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4 shadow-lg group-hover:bg-white transition-colors"><BookOpen className="w-6 h-6 text-white group-hover:text-primary-600 transition-colors" /></div>
                <h3 className="text-2xl font-bold text-white mb-2 font-display">Guide mémoire</h3>
                <p className="text-slate-200 text-sm mb-4 line-clamp-2">Tout savoir : plan type, problématique, méthodologie et soutenance orale.</p>
                <span className="text-white font-bold text-sm flex items-center gap-2 group-hover:underline">Lire le dossier <ArrowRight className="w-4 h-4" /></span>
              </div>
            </div>
            <div onClick={() => setCurrentView('cluster-these')} className="group cursor-pointer relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 bg-white">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent z-10"></div>
              <img src="https://images.unsplash.com/photo-1544531585-9847b68c8c86?auto=format&fit=crop&q=80&w=600&h=800" alt="Guide Thèse" className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
                <div className="bg-primary-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4 shadow-lg group-hover:bg-white transition-colors"><GraduationCap className="w-6 h-6 text-white group-hover:text-primary-600 transition-colors" /></div>
                <h3 className="text-2xl font-bold text-white mb-2 font-display">Guide thèse doctorat</h3>
                <p className="text-slate-200 text-sm mb-4 line-clamp-2">Réussir son PhD : du choix du sujet à la défense publique.</p>
                <span className="text-white font-bold text-sm flex items-center gap-2 group-hover:underline">Lire le dossier <ArrowRight className="w-4 h-4" /></span>
              </div>
            </div>
            <div onClick={() => setCurrentView('cluster-analyse')} className="group cursor-pointer relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 bg-white">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent z-10"></div>
              <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600&h=800" alt="Guide Analyse" className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute bottom-0 left-0 p-8 z-20 w-full">
                <div className="bg-primary-600 w-12 h-12 rounded-lg flex items-center justify-center mb-4 shadow-lg group-hover:bg-white transition-colors"><BarChart className="w-6 h-6 text-white group-hover:text-primary-600 transition-colors" /></div>
                <h3 className="text-2xl font-bold text-white mb-2 font-display">Guide analyse données</h3>
                <p className="text-slate-200 text-sm mb-4 line-clamp-2">Maîtriser SPSS, R et les statistiques pour votre étude empirique.</p>
                <span className="text-white font-bold text-sm flex items-center gap-2 group-hover:underline">Lire le dossier <ArrowRight className="w-4 h-4" /></span>
              </div>
            </div>
         </div>
       </div>
    </section>
  );

  const FAQSection = () => (
    <section id="faq" className="bg-white py-10">
       <div className="container mx-auto px-4 lg:px-6 max-w-4xl">
         <div className="text-center mb-12">
           <h2 className="text-3xl lg:text-5xl font-display font-bold text-slate-800 mb-4">Questions fréquentes (FAQ)</h2>
           <p className="text-gray-600">Tout savoir sur notre service de rédaction de mémoire et de thèse en ligne.</p>
         </div>
         <div className="space-y-4">
           {FAQ_ITEMS.map((item, index) => (
             <div key={index} className="border border-gray-200 rounded-xl overflow-hidden bg-slate-50 transition-all">
               <button onClick={() => toggleFaq(index)} className="w-full flex items-center justify-between p-5 text-left bg-white hover:bg-gray-50 transition-colors">
                 <span className="font-bold text-slate-800 pr-8 text-lg md:text-xl">{item.question}</span>
                 {faqOpenIndex === index ? <Minus className="w-5 h-5 text-primary-600 shrink-0" /> : <Plus className="w-5 h-5 text-gray-400 shrink-0" />}
               </button>
               <AnimatePresence>
                 {faqOpenIndex === index && (
                   <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                     <div className="p-5 pt-0 text-gray-600 leading-relaxed border-t border-gray-100 bg-white text-justify text-lg">{item.answer}</div>
                   </motion.div>
                 )}
               </AnimatePresence>
             </div>
           ))}
         </div>
       </div>
    </section>
  );

  const DisciplinesListSection = () => (
    <section className="py-20 bg-slate-800 text-white">
      <div className="container mx-auto px-4 lg:px-6">
        <div className="text-center mb-12">
           <h2 className="text-xl md:text-3xl font-bold font-display mb-4">Plus de 30 disciplines académiques couvertes</h2>
           <p className="text-slate-300">Droit, Économie, Gestion, Lettres, Sciences, Médecine, Ingénierie...</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3">
           {DISCIPLINES.map((discipline, idx) => {
             const hasPage = DISCIPLINE_PAGES.some(page => discipline.toLowerCase().includes(page.subtitle.toLowerCase()));
             return (
               <button key={idx} onClick={() => handleDisciplineClick(discipline)} className={`px-3 py-1.5 md:px-4 md:py-2 rounded-full border text-xs md:text-sm transition-all duration-200 ${hasPage ? 'bg-primary-600/20 border-primary-500 hover:bg-primary-600 hover:border-primary-600 cursor-pointer' : 'bg-slate-700/50 border-slate-600 hover:bg-slate-700 cursor-pointer'}`}>{discipline}</button>
             );
           })}
        </div>
      </div>
    </section>
  );

  const PaymentSection = () => (
    <section id="paiement" className="py-20 bg-white border-t border-gray-100">
      <div className="container mx-auto px-4 lg:px-6 text-center">
        <h2 className="text-2xl md:text-3xl font-bold font-display text-slate-800 mb-6">Moyens de paiement sécurisés</h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">Payez votre rédaction de mémoire en toute sécurité et en plusieurs fois. Visa, MasterCard, PayPal et Virement acceptés.</p>
        <div className="flex flex-wrap justify-center items-center gap-12 mb-10">
           <div className="h-16 w-auto flex items-center justify-center transition-transform hover:scale-105"><img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-full w-auto object-contain" loading="lazy" /></div>
           <div className="h-14 w-auto flex items-center justify-center transition-transform hover:scale-105"><img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="MasterCard" className="h-full w-auto object-contain" loading="lazy" /></div>
           <div className="h-12 w-auto flex items-center justify-center transition-transform hover:scale-105"><img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-full w-auto object-contain" loading="lazy" /></div>
           <div className="h-20 w-32 flex items-center justify-center p-2 hover:scale-105 transition-transform group"><div className="relative z-10 flex flex-col items-center"><div className="w-10 h-10 rounded border-2 border-slate-700 flex items-center justify-center mb-1 bg-white"><div className="w-6 h-0.5 bg-slate-700"></div></div><span className="text-xs font-bold text-slate-700 uppercase tracking-wide">Virement</span></div></div>
        </div>
        <button onClick={() => navigateToView('contact')} className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 px-10 rounded-full shadow-lg transition-all transform hover:-translate-y-1">Commander</button>
      </div>
    </section>
  );

  const renderContent = () => {
    switch(currentView) {
      case 'blog-post':
        return (
          <BlogPost 
            post={currentPost} 
            onBack={handleBlogBack} 
            onOpenQuote={() => navigateToView('contact')}
            onNavigateToPost={handleNavigateToPost}
          />
        );
      case 'cluster-memoire': return <ClusterMemoire onBack={handleBackToGuides} />;
      case 'cluster-these': return <ClusterThese onBack={handleBackToGuides} />;
      case 'cluster-analyse': return <ClusterAnalyse onBack={handleBackToGuides} />;
      case 'landing-page':
        if (selectedDisciplineData) return <LandingPage data={selectedDisciplineData} onBack={handleBackFromLanding} onOrder={() => navigateToView('contact')} />;
        return null;
      
      case 'about':
        return (
          <div className="pt-32 pb-20 animate-fade-in-up">
            <BackToHomeButton onClick={() => navigateToView('home')} />
            <AboutSection />
            <TrustSection />
          </div>
        );

      case 'services':
        return (
          <div className="pt-32 pb-20 animate-fade-in-up">
            <BackToHomeButton onClick={() => navigateToView('home')} />
            <ServicesSection />
          </div>
        );

      case 'experts':
        return (
          <div className="pt-32 pb-20 animate-fade-in-up">
            <BackToHomeButton onClick={() => navigateToView('home')} />
            <ExpertsSection />
          </div>
        );

      case 'blog':
        return (
          <div className="pt-32 pb-20 animate-fade-in-up">
            <BackToHomeButton onClick={() => navigateToView('home')} />
            <BlogSection />
          </div>
        );

      case 'faq':
        return (
          <div className="pt-32 pb-20 animate-fade-in-up">
            <BackToHomeButton onClick={() => navigateToView('home')} />
            <FAQSection />
          </div>
        );

      case 'contact':
        return (
          <div className="pt-28 pb-20 animate-fade-in-up bg-slate-50 min-h-screen">
             <BackToHomeButton onClick={() => navigateToView('home')} />
             <div className="container mx-auto px-4 lg:px-6">
                <div className="max-w-4xl mx-auto">
                   <div className="text-center mb-10">
                      <h2 className="text-3xl lg:text-5xl font-display font-bold text-slate-800 mb-4">Contact & Devis</h2>
                      <p className="text-gray-600 text-lg">Remplissez le formulaire ci-dessous pour recevoir une estimation gratuite sous 2 heures.</p>
                   </div>
                   <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
                      <QuoteForm initialValues={quoteDefaults} />
                   </div>
                </div>
             </div>
          </div>
        );

      case 'home':
      default:
        // L'ACCUEIL CONTIENT TOUS LES ÉLÉMENTS DANS L'ORDRE SPÉCIFIÉ
        return (
          <>
            <HeroSection />
            <AboutSection />
            <TrustSection />
            <ServicesSection />
            <ExpertsSection />
            <PolesSection />
            <GuidesSection />
            <PricingSection />
            <BlogSection />
            <FAQSection />
            <DisciplinesListSection />
            <TestimonialsSection />
            <FounderSection /> 
            <PaymentSection />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen font-sans text-gray-800 bg-white overflow-x-hidden">
      <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 transition-all duration-300 shadow-sm">
        <div className="container mx-auto px-4 lg:px-6 h-20 flex items-center justify-between relative">
          
          <button onClick={() => navigateToView('home')} className="flex items-center gap-2 z-50 cursor-pointer focus:outline-none shrink-0 group py-1">
            <Logo variant="dark" />
          </button>

          <div className="hidden md:block">
             <FloatingCalculator onSelectService={handleQuoteRequest} />
          </div>

          <div className="flex-1 max-w-xs md:max-w-md mx-2 lg:mx-6">
            <div className="relative w-full">
              <input 
                type="text" 
                placeholder="Rechercher..." 
                className="w-full bg-gray-100 border border-gray-200 text-gray-700 text-sm rounded-full py-2 lg:py-2.5 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all"
                onChange={(e) => handleSearch(e.target.value)}
              />
              <Search className="absolute left-3.5 top-2.5 lg:top-3 w-4 h-4 text-gray-400" />
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-6 font-medium text-gray-600 shrink-0">
            <button onClick={() => navigateToView('about')} className={`hover:text-primary-600 transition-colors ${currentView === 'about' ? 'text-primary-600 font-bold' : ''}`}>Qui sommes-nous ?</button>
            <button onClick={() => navigateToView('services')} className={`hover:text-primary-600 transition-colors ${currentView === 'services' ? 'text-primary-600 font-bold' : ''}`}>Nos services</button>
            <button onClick={() => navigateToView('experts')} className={`hover:text-primary-600 transition-colors ${currentView === 'experts' ? 'text-primary-600 font-bold' : ''}`}>Experts</button>
            <button onClick={() => navigateToView('blog')} className={`hover:text-primary-600 transition-colors ${currentView === 'blog' ? 'text-primary-600 font-bold' : ''}`}>Blog</button>
            <button onClick={() => navigateToView('faq')} className={`hover:text-primary-600 transition-colors ${currentView === 'faq' ? 'text-primary-600 font-bold' : ''}`}>FAQ</button>
            <button onClick={() => navigateToView('contact')} className={`hover:text-primary-600 transition-colors ${currentView === 'contact' ? 'text-primary-600 font-bold' : ''}`}>Contact</button>
            
            <button onClick={() => navigateToView('contact')} className="bg-primary-600 hover:bg-primary-700 text-white px-5 py-2.5 rounded-full transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5 font-semibold">
              Devis
            </button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <div className="md:hidden">
              <FloatingCalculator onSelectService={handleQuoteRequest} />
            </div>
            <button 
              className="p-2 z-50 text-slate-800 focus:outline-none bg-gray-100 rounded-md hover:bg-gray-200 transition-colors" 
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Ouvrir le menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>
      
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 z-[100] bg-white w-full h-full flex flex-col"
          >
             <div className="flex items-center justify-between p-6 border-b border-gray-100 bg-white">
                <div className="flex items-center gap-3">
                  <Logo variant="dark" />
                </div>
                <button 
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200 transition-colors focus:outline-none"
                >
                  <X className="w-6 h-6" />
                </button>
             </div>

             <div className="flex flex-col p-6 gap-6 text-xl font-display font-semibold overflow-y-auto bg-white pb-20">
               <button onClick={() => navigateToView('about')} className="text-left hover:text-primary-600 border-b border-gray-100 pb-4">Qui sommes-nous ?</button>
               <button onClick={() => navigateToView('services')} className="text-left hover:text-primary-600 border-b border-gray-100 pb-4">Nos services</button>
               <button onClick={() => navigateToView('experts')} className="text-left hover:text-primary-600 border-b border-gray-100 pb-4">Nos experts</button>
               <button onClick={() => navigateToView('blog')} className="text-left hover:text-primary-600 border-b border-gray-100 pb-4">Blog</button>
               <button onClick={() => navigateToView('faq')} className="text-left hover:text-primary-600 border-b border-gray-100 pb-4">FAQ</button>
               <button onClick={() => navigateToView('contact')} className="text-left hover:text-primary-600 border-b border-gray-100 pb-4">Contact</button>
               <button onClick={() => navigateToView('contact')} className="bg-primary-600 text-white text-center px-8 py-4 rounded-xl shadow-lg mt-4 active:scale-95 transition-transform">
                 Demander un devis
               </button>
             </div>
          </motion.div>
        )}
      </AnimatePresence>

      {renderContent()}

      {/* Footer */}
      <footer className="bg-slate-900 text-white pt-20 pb-10">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex flex-col gap-2 mb-6">
                <Logo variant="light" />
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Expertise académique de haut niveau pour étudiants exigeants. 100% humain, 0% plagiat, 100% confidentialité.
              </p>
              
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors text-white">
                   <Facebook className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors text-white">
                   <Linkedin className="w-5 h-5" />
                </a>
                <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-primary-600 transition-colors text-white">
                   <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-6 text-white">Liens rapides</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li><button onClick={() => navigateToView('about')} className="hover:text-primary-400 transition-colors">Qui sommes-nous ?</button></li>
                <li><button onClick={() => navigateToView('services')} className="hover:text-primary-400 transition-colors">Nos services</button></li>
                <li><button onClick={() => navigateToView('experts')} className="hover:text-primary-400 transition-colors">Notre équipe</button></li>
                <li><button onClick={() => navigateToView('faq')} className="hover:text-primary-400 transition-colors">FAQ</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6 text-white">Contact</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary-500 shrink-0" />
                  <span>+33 7 80 93 22 02</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary-500 shrink-0" />
                  <a href="mailto:redactionmemoirexpress@outlook.fr" className="hover:text-primary-400">redactionmemoirexpress@outlook.fr</a>
                </li>
                <li className="flex items-center gap-3 pt-4">
                  <Clock className="w-5 h-5 text-primary-500 shrink-0" />
                  <span>Lun - Dim : 8h - 20h</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-6 text-white">Légal</h4>
              <ul className="space-y-3 text-sm text-slate-400">
                <li><button onClick={() => setActiveModal({ title: "Mentions Légales", content: LEGAL_MENTIONS })} className="hover:text-primary-400 transition-colors">Mentions légales</button></li>
                <li><button onClick={() => setActiveModal({ title: "CGV", content: TERMS_CONDITIONS })} className="hover:text-primary-400 transition-colors">CGV</button></li>
                <li><button onClick={() => setActiveModal({ title: "Politique de confidentialité", content: PRIVACY_POLICY })} className="hover:text-primary-400 transition-colors">Politique de confidentialité</button></li>
                <li><button onClick={() => setActiveModal({ title: "Plan du site", content: SITEMAP })} className="hover:text-primary-400 transition-colors">Plan du site</button></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 pt-8 text-center text-slate-500 text-sm">
             <p>&copy; {new Date().getFullYear()} Rédaction Mémoire Express. Tous droits réservés.</p>
          </div>
        </div>
      </footer>

      {activeModal && (
        <LegalModal 
          title={activeModal.title} 
          content={activeModal.content} 
          onClose={() => setActiveModal(null)} 
        />
      )}

      {/* PROMO POPUP (-10%) CENTERED AND SQUARE */}
      <AnimatePresence>
        {showPromo && (
          <div className="fixed inset-0 z-[10000] flex items-center justify-center pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="bg-primary-700 text-white w-80 h-80 rounded-3xl shadow-2xl border-4 border-white/20 relative overflow-hidden flex flex-col items-center justify-center text-center p-6 pointer-events-auto"
            >
              {/* Close Button */}
              <button 
                onClick={() => setShowPromo(false)} 
                className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors bg-white/10 p-1 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Content */}
              <div className="mb-2">
                <span className="text-6xl font-extrabold tracking-tighter drop-shadow-md">-10%</span>
              </div>
              
              <h4 className="font-bold text-xl mb-3 leading-tight">Offre de Bienvenue</h4>
              
              <p className="text-primary-100 text-sm mb-6 leading-snug">
                Bénéficiez d'une remise de 10% sur votre première commande pour tous nos services.
              </p>

              <button 
                onClick={() => {
                  setShowPromo(false);
                  navigateToView('contact');
                }}
                className="bg-white text-primary-700 text-sm font-bold py-3 px-8 rounded-xl hover:bg-gray-50 transition-colors shadow-lg w-full"
              >
                J'en profite
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Cookie Banner - Force Z-Index High */}
      {cookieConsent === null && (
        <div className="fixed bottom-0 left-0 w-full bg-slate-900 p-4 z-[9999] border-t border-slate-800 shadow-2xl animate-fade-in-up">
           <button 
             onClick={() => handleCookieConsent('refused')}
             className="absolute top-2 right-2 text-slate-500 hover:text-white transition-colors p-1"
           >
             <X className="w-5 h-5" />
           </button>
           <div className="flex flex-col md:flex-row items-center justify-between gap-4 max-w-6xl mx-auto">
             <div className="flex items-center gap-3">
               <Cookie className="w-6 h-6 text-primary-400 shrink-0" />
               <p className="text-slate-300 text-sm">Nous utilisons des cookies pour assurer le bon fonctionnement du site.</p>
             </div>
             <div className="flex gap-3 shrink-0">
                <button onClick={() => handleCookieConsent('refused')} className="text-slate-400 hover:text-white text-sm font-medium px-4 py-2 border border-slate-700 rounded-lg hover:border-slate-500 transition-all">Refuser</button>
                <button onClick={() => handleCookieConsent('accepted')} className="bg-primary-600 hover:bg-primary-700 text-white text-sm font-bold px-6 py-2 rounded-lg transition-all shadow-lg shadow-primary-900/50">Accepter</button>
             </div>
           </div>
        </div>
      )}

      {/* Floating Buttons: WhatsApp Left (Official Logo), Chatbot Right */}
      <div className="fixed bottom-6 left-6 z-50">
        <a 
          href="https://wa.me/33780932202"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-16 h-16 bg-[#25D366] hover:bg-[#20b858] text-white rounded-full shadow-lg transition-transform hover:scale-110 duration-300"
          aria-label="Contact WhatsApp"
        >
          {/* Official WhatsApp SVG Logo */}
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-9 h-9">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
          </svg>
        </a>
      </div>

      <Chatbot />
    </div>
  );
};

export default App;
