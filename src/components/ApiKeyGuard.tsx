import React, { useEffect, useState } from 'react';
import { checkApiKey, openApiKeySelector } from '@/src/lib/aistudio';
import { motion, AnimatePresence } from 'motion/react';
import { Key, AlertCircle, ExternalLink } from 'lucide-react';

interface ApiKeyGuardProps {
  children: React.ReactNode;
}

export const ApiKeyGuard: React.FC<ApiKeyGuardProps> = ({ children }) => {
  const [hasKey, setHasKey] = useState<boolean | null>(null);

  useEffect(() => {
    const check = async () => {
      const result = await checkApiKey();
      setHasKey(result);
    };
    check();
  }, []);

  const handleSelectKey = async () => {
    await openApiKeySelector();
    // Assume success after triggering openSelectKey as per guidelines
    setHasKey(true);
  };

  if (hasKey === null) return null;

  return (
    <AnimatePresence mode="wait">
      {!hasKey ? (
        <motion.div
          key="guard"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
        >
          <div className="max-w-md w-full bg-[#f5f2ed] border border-[#1a1a1a]/20 rounded-2xl p-8 shadow-2xl">
            <div className="flex flex-col items-center text-center space-y-6">
              <div className="w-16 h-16 bg-[#1a1a1a] rounded-full flex items-center justify-center">
                <Key className="w-8 h-8 text-[#f5f2ed]" />
              </div>
              
              <div className="space-y-2">
                <h2 className="text-2xl font-serif font-bold text-[#1a1a1a]">Historical Access Required</h2>
                <p className="text-[#1a1a1a]/70 font-sans">
                  To generate the high-fidelity historical documentary, you must select a paid Gemini API key.
                </p>
              </div>

              <div className="bg-amber-100 border border-amber-200 rounded-lg p-4 flex items-start space-x-3 text-left">
                <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-amber-800">
                  <p className="font-semibold mb-1">Billing Required</p>
                  <p>Veo video generation requires an API key from a paid Google Cloud project.</p>
                  <a 
                    href="https://ai.google.dev/gemini-api/docs/billing" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center mt-2 text-amber-900 font-bold hover:underline"
                  >
                    View Billing Docs <ExternalLink className="w-3 h-3 ml-1" />
                  </a>
                </div>
              </div>

              <button
                onClick={handleSelectKey}
                className="w-full py-4 bg-[#1a1a1a] text-[#f5f2ed] rounded-xl font-bold hover:bg-[#1a1a1a]/90 transition-colors shadow-lg"
              >
                Select API Key
              </button>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="h-full"
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
