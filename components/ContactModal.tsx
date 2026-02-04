import React, { useState } from 'react';
import { X, Send, CheckCircle, Loader2, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../lib/supabaseClient';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  pageSlug?: string;
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose, pageSlug = 'default-page' }) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!acceptedTerms) {
      setErrorMsg('É necessário aceitar os termos para continuar.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const { error } = await supabase
        .from('leads')
        .insert([
          {
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            message: formData.message,
            slug: pageSlug
          }
        ]);

      if (error) throw error;

      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Limpar formulário
      setFormData({ name: '', email: '', phone: '', message: '' });
      setAcceptedTerms(false);

      setTimeout(() => {
        setIsSuccess(false);
        onClose();
      }, 3000);

    } catch (error: any) {
      console.error('Erro ao enviar lead:', error);
      setErrorMsg('Ocorreu um erro ao enviar. Tente novamente.');
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm"
          />
          
          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl shadow-orange-500/10 pointer-events-auto overflow-hidden"
            >
              <div className="p-6 relative">
                <button 
                  onClick={onClose}
                  className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
                >
                  <X size={24} />
                </button>

                {!isSuccess ? (
                  <>
                    <h3 className="text-2xl font-bold text-white mb-2">Fale com nosso consultor</h3>
                    <p className="text-slate-400 mb-6 text-sm">Preencha seus dados e entraremos em contato rapidamente.</p>
                    
                    {errorMsg && (
                      <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg flex items-center gap-2 text-red-400 text-sm">
                        <AlertCircle size={16} />
                        {errorMsg}
                      </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-1">Nome</label>
                        <input 
                          required
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                          placeholder="Seu nome"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-1">Email</label>
                        <input 
                          required
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                          placeholder="seu@email.com"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-1">WhatsApp / Telefone</label>
                        <input 
                          required
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                          placeholder="(00) 00000-0000"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-1">Como podemos ajudar?</label>
                        <textarea 
                          rows={3}
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                          placeholder="Quero criar um site para minha empresa..."
                        ></textarea>
                      </div>

                      {/* Consentimento LGPD */}
                      <div className="flex items-start gap-3 pt-2">
                        <div className="relative flex items-center">
                          <input
                            id="terms"
                            type="checkbox"
                            required
                            checked={acceptedTerms}
                            onChange={(e) => setAcceptedTerms(e.target.checked)}
                            className="peer h-5 w-5 cursor-pointer appearance-none rounded border border-slate-600 bg-slate-800 checked:border-orange-500 checked:bg-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/50 transition-all"
                          />
                          <svg
                            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white opacity-0 peer-checked:opacity-100 transition-opacity"
                            xmlns="http://www.w3.org/2000/svg"
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg>
                        </div>
                        <label htmlFor="terms" className="text-xs text-slate-400 cursor-pointer select-none leading-relaxed">
                          Concordo em compartilhar meus dados para contato comercial, de acordo com a <a href="#" className="text-orange-500 hover:text-orange-400 hover:underline">Política de Privacidade</a> e <a href="#" className="text-orange-500 hover:text-orange-400 hover:underline">Termos de Uso</a> (LGPD).
                        </label>
                      </div>
                      
                      <button 
                        type="submit"
                        disabled={isSubmitting || !acceptedTerms}
                        className="w-full bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-orange-400 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none mt-4"
                      >
                        {isSubmitting ? <Loader2 className="animate-spin" /> : <Send size={18} />}
                        {isSubmitting ? 'Enviando...' : 'Solicitar Contato'}
                      </button>
                    </form>
                  </>
                ) : (
                  <div className="py-12 flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center text-green-500 mb-4">
                      <CheckCircle size={32} />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">Mensagem Enviada!</h3>
                    <p className="text-slate-400">Em breve um de nossos especialistas entrará em contato.</p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ContactModal;