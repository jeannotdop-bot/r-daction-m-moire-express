
import React, { useState, useEffect, useRef } from 'react';
import { Calculator, X, ChevronDown } from 'lucide-react';

interface FloatingCalculatorProps {
  onSelectService?: (service: string, pages?: number) => void;
}

const FloatingCalculator: React.FC<FloatingCalculatorProps> = ({ onSelectService }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [serviceType, setServiceType] = useState('licence');
  const [pages, setPages] = useState(50);
  const [price, setPrice] = useState(0);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Configuration stricte : UNIQUEMENT les services avec tarif chiffré (pas de "sur devis")
  const calculableServices = [
    { id: 'licence', name: 'Rédaction de mémoire de licence', price: 20, type: 'per_page' },
    { id: 'master', name: 'Rédaction de mémoire de master', price: 30, type: 'per_page' },
    { id: 'these', name: 'Rédaction de thèse de doctorat', price: 45, type: 'per_page' },
    { id: 'activite', name: 'Rédaction de rapports d\'activités', price: 15, type: 'per_page' },
    { id: 'stage', name: 'Rédaction de rapports de stage', price: 100, type: 'fixed' }, // Forfait
  ];

  useEffect(() => {
    const selected = calculableServices.find(s => s.id === serviceType);
    if (selected) {
      if (selected.type === 'fixed') {
        setPrice(selected.price);
      } else {
        setPrice(selected.price * pages);
      }
    }
  }, [serviceType, pages]);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentService = calculableServices.find(s => s.id === serviceType);

  return (
    <div className="relative z-50 font-sans mx-2 lg:mx-4" ref={dropdownRef}>
      {/* Bouton d'ouverture (Intégré à la Navbar) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-2 rounded-full transition-all duration-300 border border-slate-200"
        aria-label="Ouvrir le calculateur"
      >
        <div className="relative">
          <Calculator className="w-5 h-5 text-primary-600" />
        </div>
        <span className="font-bold text-sm tracking-wide hidden xl:block">Calculateur</span>
        <ChevronDown className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {/* Popup du Calculateur */}
      {isOpen && (
        <div className="fixed top-20 left-0 right-0 mx-auto w-[90vw] max-w-sm md:absolute md:top-full md:left-0 md:right-auto md:w-[320px] md:mx-0 max-h-[80vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-gray-200 animate-fade-in-up z-[100]">
          {/* Header */}
          <div className="bg-slate-800 p-4 flex justify-between items-center text-white sticky top-0 z-10">
            <h3 className="font-bold text-base flex items-center gap-2">
               <Calculator className="w-4 h-4 text-primary-400" /> 
               Estimer mon tarif
            </h3>
            <button 
              onClick={() => setIsOpen(false)} 
              className="p-1 hover:bg-white/20 rounded-full transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-5 space-y-4">
            {/* Sélection du Service */}
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                Je souhaite faire rédiger :
              </label>
              <div className="relative">
                <select 
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="w-full pl-3 pr-8 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none appearance-none font-medium text-gray-700 transition-shadow"
                >
                  {calculableServices.map(s => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-3 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Slider ou Info Forfait */}
            {currentService?.type !== 'fixed' ? (
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <div className="flex justify-between items-end mb-3">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">Volume</label>
                  <span className="text-primary-600 font-bold text-base">{pages} pages</span>
                </div>
                
                <input 
                  type="range" 
                  min="10" 
                  max="200" 
                  step="5"
                  value={pages}
                  onChange={(e) => setPages(Number(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary-600"
                />
                <div className="flex justify-between text-[10px] text-gray-400 mt-2 font-medium">
                  <span>10 pages</span>
                  <span>200 pages</span>
                </div>
              </div>
            ) : (
               <div className="p-3 bg-blue-50 text-blue-800 rounded-xl text-xs border border-blue-100 flex items-start gap-2">
                  <span className="text-lg">ℹ️</span>
                  <p className="leading-snug">Tarif <span className="font-bold">forfaitaire unique</span>, peu importe la taille.</p>
               </div>
            )}

            {/* Résultat */}
            <div className="border-t border-gray-100 pt-3 mt-1">
               <div className="flex justify-between items-center mb-1">
                 <span className="text-sm font-medium text-gray-600">Total estimé :</span>
                 <span className="text-xl font-bold text-slate-800">{price} €</span>
               </div>
               <p className="text-[10px] text-right text-gray-400">Hors urgences</p>
            </div>

            {/* Bouton vers Devis */}
            <button 
              onClick={() => {
                setIsOpen(false);
                if (onSelectService && currentService) {
                   onSelectService(currentService.name, pages);
                }
                const devisSection = document.getElementById('devis');
                if (devisSection) {
                  const headerOffset = 100;
                  const elementPosition = devisSection.getBoundingClientRect().top;
                  const offsetPosition = elementPosition + window.scrollY - headerOffset;
                  window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                  });
                }
              }}
              className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-2.5 rounded-xl shadow-md transition-colors text-sm"
            >
              Commander
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FloatingCalculator;
