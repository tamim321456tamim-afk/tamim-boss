import React, { useState } from 'react';
import { Header } from './components/Header';
import { InputSection } from './components/InputSection';
import { ResultSection } from './components/ResultSection';
import { generateMetadata } from './services/geminiService';
import { Platform, VideoMetadata } from './types';
import { AlertCircle } from 'lucide-react';
import { MouseEffects } from './components/MouseEffects';
import { BackgroundLogo } from './components/BackgroundLogo';

const App: React.FC = () => {
  const [data, setData] = useState<VideoMetadata | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (topic: string, platform: Platform) => {
    setIsLoading(true);
    setError(null);
    setData(null);

    try {
      const result = await generateMetadata(topic, platform);
      setData(result);
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-gray-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 relative overflow-hidden">
      {/* Background Elements */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-black to-black -z-10"></div>
      <BackgroundLogo />
      <MouseEffects />

      <Header />
      
      <main className="container mx-auto pt-8 relative z-10">
        <InputSection onGenerate={handleGenerate} isLoading={isLoading} />
        
        {error && (
          <div className="max-w-5xl mx-auto p-4">
             <div className="bg-red-500/10 backdrop-blur-md border border-red-500/20 rounded-xl p-4 flex items-center gap-3 text-red-200 shadow-[0_0_20px_rgba(239,68,68,0.2)]">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <p>{error}</p>
             </div>
          </div>
        )}

        {data && !isLoading && (
          <div className="animate-in fade-in slide-in-from-bottom-10 duration-700 ease-out">
            <ResultSection data={data} />
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
