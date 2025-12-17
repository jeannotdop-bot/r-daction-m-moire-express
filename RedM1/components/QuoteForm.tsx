
import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Mail, CheckCircle, ArrowRight, User, Phone, FileText, Calendar, Upload, FileCheck, Loader2, Shield, Clock, ChevronLeft, ArrowLeft, MessageSquare } from 'lucide-react';
import { QuoteFormData } from '../types';
import { SERVICES_LIST, COUNTRY_CODES } from '../constants';
import emailjs from '@emailjs/browser';

interface QuoteFormProps {
  initialValues?: { type: string; pages?: number } | null;
}

const QuoteForm: React.FC<QuoteFormProps> = ({ initialValues }) => {
  const { register, handleSubmit, setValue, watch, trigger, formState: { errors } } = useForm<QuoteFormData>({
    defaultValues: {
      type: 'Rédaction de mémoire de master',
      level: 'Master (M1-M2)'
    }
  });
  
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [selectedCountryCode, setSelectedCountryCode] = useState(COUNTRY_CODES[0]);

  // Observer les valeurs pour l'affichage conditionnel ou les classes actives
  const currentLevel = watch('level');

  useEffect(() => {
    if (initialValues) {
       const serviceType = initialValues.type;
       
       if (initialValues.pages) {
         setValue('pages', initialValues.pages.toString());
       }

       if (SERVICES_LIST.includes(serviceType)) {
         setValue('type', serviceType);
       } else {
         const level = serviceType.toLowerCase();
         if (level.includes('licence')) setValue('type', 'Rédaction de mémoire de licence');
         else if (level.includes('master')) setValue('type', 'Rédaction de mémoire de master');
         else if (level.includes('doctorat') || level.includes('thèse') || level.includes('these')) setValue('type', 'Thèse de doctorat');
         else if (level.includes('stage')) setValue('type', 'Rédaction de rapports de stage');
         else if (level.includes('activite') || level.includes('activité')) setValue('type', "Rédaction de rapports d'activités");
         else if (level.includes('correction') || level.includes('relecture')) setValue('type', 'Correction et relecture');
         else if (level.includes('données') || level.includes('analyse') || level.includes('spss')) setValue('type', 'Analyse de données (SPSS/R)');
       }
    }
  }, [initialValues, setValue]);

  const onSubmit = (data: QuoteFormData) => {
    setIsSending(true);

    const templateParams = {
        name: data.name,
        email: data.email,
        phone: `${selectedCountryCode.dial} ${data.phone}`,
        type: data.type,
        level: data.level,
        subject: data.subject,
        pages: data.pages || 'Non spécifié',
        deadline: data.deadline,
        message: data.message || 'Aucun message'
    };

    emailjs.send(
        'service_7p9n1ls',
        'template_7nz7w5r',
        templateParams,
        '1XvzMFGwlYaBH9j2v'
    )
    .then((response) => {
        setIsSubmitted(true);
        setIsSending(false);
    }, (err) => {
        console.error('FAILED...', err);
        alert("Une erreur s'est produite lors de l'envoi du formulaire. Veuillez réessayer.");
        setIsSending(false);
    });
  };

  const nextStep = async () => {
    let isValid = false;
    if (step === 1) {
      isValid = await trigger(['type', 'level']);
    } else if (step === 2) {
      isValid = await trigger(['subject', 'deadline']);
    }

    if (isValid) {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFileName(e.target.files[0].name);
    }
  };

  const inputClasses = "w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 bg-white text-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all placeholder-gray-400 text-sm font-medium";
  const selectClasses = "w-full pl-10 pr-8 py-3 rounded-lg border border-gray-200 bg-white text-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all appearance-none text-sm font-medium truncate";

  if (isSubmitted) {
    return (
      <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 h-full flex flex-col justify-center items-center text-center min-h-[500px]">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 animate-bounce">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        <h3 className="text-3xl font-display font-bold text-slate-900 mb-3">Demande Reçue !</h3>
        <p className="text-gray-600 mb-8 text-base leading-relaxed max-w-sm">
          Merci {watch('name')}. Un expert académique analyse votre demande et vous répondra sous 2 heures avec un devis précis.
        </p>
        
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-8 text-sm text-slate-600 w-full">
           Pour envoyer des pièces jointes supplémentaires, écrivez à : <br/>
           <strong className="font-bold text-slate-900 block mt-1">redactionmemoirexpress@outlook.fr</strong>
        </div>

        <button 
          onClick={() => {
            setIsSubmitted(false);
            setFileName(null);
            setStep(1);
          }}
          className="text-primary-600 font-bold text-sm hover:underline flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" /> Nouvelle demande
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-2xl shadow-slate-200/50 border border-gray-100 relative z-20 font-sans overflow-hidden flex flex-col h-full min-h-[580px]">
      
      {/* Header Dark Section */}
      <div className="bg-slate-900 p-6 pb-8 text-white relative shrink-0">
         <div className="flex justify-between items-center mb-2">
            <h3 className="text-xl font-display font-bold">Devis Express Gratuit</h3>
            <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wide">
              Dispo: Immédiate
            </span>
         </div>
         <p className="text-slate-400 text-xs mb-6 flex items-center gap-1.5 font-medium">
            <Clock className="w-3.5 h-3.5" /> Réponse garantie sous 120 min
         </p>
         
         {/* Progress Bar */}
         <div className="flex gap-2">
            <div className={`h-1.5 rounded-full flex-1 transition-all duration-500 ${step >= 1 ? 'bg-primary-500' : 'bg-slate-700'}`}></div>
            <div className={`h-1.5 rounded-full flex-1 transition-all duration-500 ${step >= 2 ? 'bg-primary-500' : 'bg-slate-700'}`}></div>
            <div className={`h-1.5 rounded-full flex-1 transition-all duration-500 ${step >= 3 ? 'bg-primary-500' : 'bg-slate-700'}`}></div>
         </div>
      </div>

      {/* Form Body */}
      <form onSubmit={handleSubmit(onSubmit)} className="p-6 md:p-8 flex-1 flex flex-col">
        
        {/* STEP 1: PROJET */}
        {step === 1 && (
          <div className="flex-1 space-y-6 animate-fade-in-up">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-3">
                Quel est votre projet ? <span className="text-red-500">*</span>
              </label>
              <div className="relative group">
                 <FileText className="absolute left-3 top-3.5 w-5 h-5 text-gray-400 group-hover:text-primary-600 transition-colors z-10" />
                 <select 
                   {...register('type', { required: true })}
                   className={selectClasses}
                 >
                   {SERVICES_LIST.map((service, idx) => (
                     <option key={idx} value={service}>{service}</option>
                   ))}
                 </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-3">
                Niveau académique <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-2 gap-3">
                 {['Licence (L1-L3)', 'Master (M1-M2)', 'Doctorat / PhD', 'Professionnel'].map((lvl) => (
                   <label key={lvl} className="cursor-pointer relative group">
                      <input 
                        type="radio" 
                        value={lvl}
                        {...register('level', { required: true })}
                        className="peer sr-only"
                      />
                      <div className="w-full text-center py-3 px-2 rounded-xl border-2 border-slate-100 text-xs font-bold text-slate-600 bg-white peer-checked:bg-primary-50 peer-checked:text-primary-700 peer-checked:border-primary-600 transition-all hover:border-primary-200 shadow-sm peer-checked:shadow-md">
                        {lvl}
                      </div>
                   </label>
                 ))}
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex gap-3 items-start mt-4">
              <Shield className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
              <p className="text-xs text-blue-800 leading-relaxed font-medium">
                <strong className="block mb-1">Confidentialité totale</strong>
                Vos données ne seront jamais partagées. Nous respectons strictement le RGPD et l'anonymat académique.
              </p>
            </div>
          </div>
        )}

        {/* STEP 2: DÉTAILS */}
        {step === 2 && (
          <div className="flex-1 space-y-5 animate-fade-in-up">
            <div>
               <label className="block text-sm font-bold text-slate-700 mb-2">Matière / Sujet <span className="text-red-500">*</span></label>
               <input 
                 type="text" 
                 {...register('subject', { required: true })}
                 className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-gray-900 focus:ring-2 focus:ring-primary-500 outline-none text-sm font-medium placeholder-gray-400"
                 placeholder="Ex: Droit des affaires, Marketing du luxe..."
                 autoFocus
               />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Pages (approx)</label>
                <input 
                  type="number" 
                  {...register('pages')}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-gray-900 focus:ring-2 focus:ring-primary-500 outline-none text-sm font-medium"
                  placeholder="Ex: 50"
                />
              </div>
              <div>
                 <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Date limite <span className="text-red-500">*</span></label>
                 <div className="relative group">
                    <Calendar className="absolute left-3 top-3.5 w-4 h-4 text-gray-400 group-hover:text-primary-600 transition-colors" />
                    <input 
                      type="date" 
                      {...register('deadline', { required: true })}
                      className={inputClasses}
                    />
                 </div>
              </div>
            </div>

            {/* Zone de texte pour s'exprimer (Petit cadre demandé) */}
            <div>
               <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Message / Précisions (Optionnel)</label>
               <div className="relative group">
                  <MessageSquare className="absolute left-3 top-3.5 w-4 h-4 text-gray-400 group-hover:text-primary-600 transition-colors" />
                  <textarea 
                    {...register('message')}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 bg-white text-gray-900 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all placeholder-gray-400 text-sm font-medium min-h-[80px] resize-none"
                    placeholder="Détails supplémentaires sur votre demande..."
                  />
               </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Fichier (Optionnel)</label>
              <div className={`border-2 border-dashed rounded-xl p-3 flex flex-col items-center justify-center transition-colors cursor-pointer relative group ${fileName ? 'bg-green-50 border-green-300' : 'bg-gray-50 border-gray-200 hover:border-primary-300 hover:bg-primary-50'}`}>
                 <input 
                   type="file" 
                   className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                   accept=".pdf,.doc,.docx"
                   onChange={handleFileChange}
                 />
                 {fileName ? (
                   <>
                     <FileCheck className="w-8 h-8 text-green-500 mb-2" />
                     <span className="text-xs font-bold text-green-700 truncate w-full px-2 text-center">{fileName}</span>
                   </>
                 ) : (
                   <div className="flex flex-col items-center text-center">
                     <Upload className="w-5 h-5 text-gray-400 mb-1 group-hover:text-primary-600 transition-colors" />
                     <span className="text-[10px] font-bold text-gray-500 group-hover:text-primary-700">Glisser ou cliquer pour<br/>ajouter un fichier</span>
                   </div>
                 )}
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: CONTACT */}
        {step === 3 && (
          <div className="flex-1 space-y-5 animate-fade-in-up">
            <div className="text-center mb-2">
               <h4 className="text-lg font-bold text-slate-800">Dernière étape !</h4>
               <p className="text-sm text-gray-500">Où devons-nous envoyer votre devis ?</p>
            </div>

            <div className="space-y-4">
               <div className="relative group">
                  <User className="absolute left-3 top-3.5 w-4 h-4 text-gray-400 group-hover:text-primary-600 transition-colors" />
                  <input 
                    type="text" 
                    {...register('name', { required: true })}
                    placeholder="Votre nom complet"
                    className={inputClasses}
                    autoFocus
                  />
               </div>
               <div className="relative group">
                  <Mail className="absolute left-3 top-3.5 w-4 h-4 text-gray-400 group-hover:text-primary-600 transition-colors" />
                  <input 
                    type="email" 
                    {...register('email', { required: true })}
                    placeholder="Votre email universitaire ou personnel"
                    className={inputClasses}
                  />
               </div>
               
               <div className="flex gap-2">
                  <div className="relative w-[35%]">
                     <select 
                       value={selectedCountryCode.code}
                       onChange={(e) => setSelectedCountryCode(COUNTRY_CODES.find(c => c.code === e.target.value) || COUNTRY_CODES[0])}
                       className="w-full pl-2 pr-1 py-3 rounded-lg border border-gray-200 bg-white text-gray-900 focus:ring-2 focus:ring-primary-500 outline-none appearance-none text-sm font-medium"
                     >
                       {COUNTRY_CODES.map((country) => (
                         <option key={country.code} value={country.code}>
                           {country.flag} {country.dial}
                         </option>
                       ))}
                     </select>
                  </div>
                  <div className="relative flex-1 group">
                     <Phone className="absolute left-3 top-3.5 w-4 h-4 text-gray-400 group-hover:text-primary-600 transition-colors" />
                     <input 
                       type="tel" 
                       {...register('phone')}
                       placeholder="06 12 34 56 78"
                       className={inputClasses}
                     />
                  </div>
               </div>
            </div>
          </div>
        )}

        {/* NAVIGATION BUTTONS */}
        <div className="pt-6 mt-auto">
           {step < 3 ? (
             <button 
               type="button"
               onClick={nextStep}
               className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-3 group"
             >
               <span>Étape suivante</span>
               <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
             </button>
           ) : (
             <button 
                type="submit"
                disabled={isSending}
                className={`w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-3 group ${isSending ? 'opacity-75 cursor-not-allowed' : ''}`}
             >
                {isSending ? (
                   <>
                     <Loader2 className="w-5 h-5 animate-spin" />
                     <span>Envoi en cours...</span>
                   </>
                ) : (
                   <>
                     <span>Obtenir mon devis gratuit</span>
                     <CheckCircle className="w-5 h-5" />
                   </>
                )}
             </button>
           )}

           {step > 1 && !isSending && (
             <button 
               type="button"
               onClick={prevStep}
               className="w-full mt-3 text-sm text-slate-400 hover:text-slate-600 font-medium py-2 flex items-center justify-center gap-1 transition-colors"
             >
               <ChevronLeft className="w-4 h-4" /> Retour à l'étape précédente
             </button>
           )}
        </div>
      </form>
    </div>
  );
};

export default QuoteForm;
