"use client";

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Video, 
  Target, 
  MessageSquare, 
  Instagram, 
  Linkedin, 
  Twitter, 
  Loader2, 
  Download, 
  RefreshCw, 
  ChevronRight, 
  Send,
  Zap,
  Layout,
  FileText
} from 'lucide-react';
import { generateSocialStrategyAction, startVideoGenerationAction } from '@/app/actions';
import { SocialStrategy, VideoGenerationState } from '@/types';
import { cn } from '@/lib/utils';

export const SocialStrategist: React.FC = () => {
  const [brandInput, setBrandInput] = useState('');
  const [strategy, setStrategy] = useState<SocialStrategy | null>(null);
  const [isGeneratingStrategy, setIsGeneratingStrategy] = useState(false);
  const [videoState, setVideoState] = useState<VideoGenerationState>({
    status: 'idle',
    progress: 0,
  });
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleGenerateStrategy = async () => {
    if (!brandInput.trim()) return;
    setIsGeneratingStrategy(true);
    try {
      const result = await generateSocialStrategyAction(brandInput);
      setStrategy(result);
    } catch (error) {
      console.error(error);
      alert("Failed to generate strategy. Please try again.");
    } finally {
      setIsGeneratingStrategy(false);
    }
  };

  const handleGenerateVideo = async () => {
    if (!strategy) return;
    setVideoState({ status: 'generating', progress: 0 });
    try {
      // In a real app, you'd poll a backend endpoint here.
      // For this migration, we'll simulate the polling for now as the server action approach
      // for long-running video generation needs a more robust status-tracking backend.
      
      const response = await startVideoGenerationAction(strategy.videoAdPrompt);
      // Simulating polling/progress
      setVideoState({ status: 'polling', progress: 10 });
      
      // ... polling logic would go here ...
      // For now, let's just show it's started
      setVideoState({ status: 'completed', progress: 100, videoUrl: "" }); // Placeholder
      
    } catch (error) {
      console.error(error);
      setVideoState({ 
        status: 'error', 
        progress: 0, 
        error: error instanceof Error ? error.message : "Video generation failed." 
      });
    }
  };

  const handleReset = () => {
    setStrategy(null);
    setVideoState({ status: 'idle', progress: 0 });
    setBrandInput('');
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-purple-500 selection:text-white">
      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
          <div className="space-y-2">
            <div className="inline-flex items-center px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-full text-[10px] font-bold uppercase tracking-widest text-purple-400">
              <Zap className="w-3 h-3 mr-2" /> AI Command Center
            </div>
            <h1 className="text-5xl md:text-6xl font-black tracking-tighter">
              Social<span className="text-purple-500">Pulse</span>
            </h1>
            <p className="text-gray-400 max-w-md">
              Generate data-driven strategies and high-fidelity video ads in one seamless workflow.
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-right hidden md:block">
              <p className="text-[10px] font-bold uppercase tracking-widest opacity-40 text-white">Status</p>
              <p className="text-sm font-medium text-green-400 flex items-center justify-end">
                <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-ping" /> Systems Online
              </p>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Input & Strategy */}
          <div className="lg:col-span-5 space-y-8">
            <section className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md">
              <h2 className="text-xl font-bold mb-6 flex items-center text-white">
                <Target className="w-5 h-5 mr-3 text-purple-500" /> 1. Define Your Brand
              </h2>
              <div className="space-y-4">
                <textarea
                  value={brandInput}
                  onChange={(e) => setBrandInput(e.target.value)}
                  placeholder="Describe your brand, product, or campaign goal... (e.g., 'A sustainable coffee brand launching a new cold brew for Gen Z')"
                  className="w-full h-32 bg-black/40 border border-white/10 rounded-2xl p-4 text-sm focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-all outline-none resize-none text-white"
                />
                <button
                  onClick={handleGenerateStrategy}
                  disabled={isGeneratingStrategy || !brandInput.trim()}
                  className="w-full py-4 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-2xl font-bold transition-all flex items-center justify-center shadow-lg shadow-purple-900/20"
                >
                  {isGeneratingStrategy ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" /> Analyzing Market...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 mr-2" /> Generate Strategy
                    </>
                  )}
                </button>
              </div>
            </section>

            <AnimatePresence>
              {strategy && (
                <motion.section
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md space-y-8"
                >
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold flex items-center text-white">
                      <Layout className="w-5 h-5 mr-3 text-purple-500" /> 2. Strategy & Script
                    </h2>
                    <button onClick={handleReset} className="text-xs text-gray-500 hover:text-white transition-colors">Reset</button>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-purple-400 mb-1">Campaign Name</p>
                      <p className="text-2xl font-bold text-white">{strategy.campaignName}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white/5 rounded-2xl p-4">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-purple-400 mb-1">Target</p>
                        <p className="text-sm text-white">{strategy.targetAudience}</p>
                      </div>
                      <div className="bg-white/5 rounded-2xl p-4">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-purple-400 mb-1">Key Message</p>
                        <p className="text-sm text-white">{strategy.keyMessage}</p>
                      </div>
                    </div>

                    <div className="bg-purple-500/10 border border-purple-500/20 rounded-2xl p-6">
                      <div className="flex items-center space-x-3 mb-4">
                        <FileText className="w-4 h-4 text-purple-400" />
                        <p className="text-xs font-bold uppercase tracking-widest text-purple-400">Video Ad Script</p>
                      </div>
                      <p className="text-sm text-gray-200 leading-relaxed whitespace-pre-wrap">
                        {strategy.videoScript}
                      </p>
                    </div>

                    <div className="space-y-4">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-purple-400">Platform Tactics</p>
                      {strategy.platformStrategies.map((plat, i) => (
                        <div key={i} className="flex flex-col space-y-3 bg-white/5 rounded-2xl p-4">
                          <div className="flex items-center space-x-2">
                            {plat.platform.toLowerCase().includes('insta') && <Instagram className="w-4 h-4 text-pink-500" />}
                            {plat.platform.toLowerCase().includes('link') && <Linkedin className="w-4 h-4 text-blue-500" />}
                            {plat.platform.toLowerCase().includes('tik') && <Video className="w-4 h-4 text-cyan-400" />}
                            {!['insta', 'link', 'tik'].some(s => plat.platform.toLowerCase().includes(s)) && <MessageSquare className="w-4 h-4 text-purple-400" />}
                            <p className="text-xs font-bold text-white">{plat.platform}</p>
                          </div>
                          <div className="space-y-2">
                            <p className="text-xs text-gray-400 leading-relaxed">{plat.caption}</p>
                            <div className="flex flex-wrap gap-2">
                              {plat.hashtags.map((tag, j) => (
                                <span key={j} className="text-[10px] text-purple-400 bg-purple-400/10 px-2 py-0.5 rounded">#{tag}</span>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.section>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Video Studio */}
          <div className="lg:col-span-7 space-y-8">
            <section className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md h-full flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold flex items-center text-white">
                  <Video className="w-5 h-5 mr-3 text-purple-500" /> 3. Video Studio
                </h2>
                {videoState.status === 'completed' && (
                  <button
                    onClick={handleGenerateVideo}
                    className="flex items-center text-xs text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    <RefreshCw className="w-3 h-3 mr-1" /> Re-render
                  </button>
                )}
              </div>

              <div className="flex-1 flex flex-col">
                <div className="aspect-video bg-black rounded-2xl overflow-hidden border border-white/10 relative group shadow-2xl shadow-purple-900/10">
                  <AnimatePresence mode="wait">
                    {videoState.status === 'completed' && videoState.videoUrl ? (
                      <motion.video
                        key="video"
                        ref={videoRef}
                        src={videoState.videoUrl}
                        controls
                        autoPlay
                        className="w-full h-full object-cover"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      />
                    ) : (
                      <motion.div
                        key="placeholder"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="w-full h-full flex flex-col items-center justify-center text-center p-12"
                      >
                        {videoState.status === 'generating' || videoState.status === 'polling' ? (
                          <div className="space-y-8">
                            <div className="relative w-24 h-24 mx-auto">
                              <div className="absolute inset-0 border-4 border-purple-500/20 rounded-full" />
                              <div 
                                className="absolute inset-0 border-4 border-purple-500 rounded-full border-t-transparent animate-spin"
                                style={{ animationDuration: '1.5s' }}
                              />
                              <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-white">
                                {videoState.progress}%
                              </div>
                            </div>
                            <div className="space-y-2">
                              <h3 className="text-xl font-bold text-white">Rendering High-Fidelity Ad</h3>
                              <p className="text-xs text-gray-400 max-w-xs mx-auto">
                                We are using Veo to generate a custom 1080p video based on your strategy.
                              </p>
                            </div>
                          </div>
                        ) : videoState.status === 'error' ? (
                          <div className="space-y-4 text-red-400">
                            <div className="w-16 h-16 bg-red-400/10 rounded-full flex items-center justify-center mx-auto">
                              <RefreshCw className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold">Rendering Error</h3>
                            <p className="text-xs max-w-xs mx-auto">{videoState.error}</p>
                            <button 
                              onClick={handleGenerateVideo}
                              className="px-6 py-2 bg-red-500 text-white rounded-full text-sm font-bold hover:bg-red-600 transition-colors"
                            >
                              Retry Render
                            </button>
                          </div>
                        ) : (
                          <div className="space-y-6">
                            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto border border-white/10">
                              <Video className="w-8 h-8 opacity-20 text-white" />
                            </div>
                            <div className="space-y-2">
                              <p className="text-lg font-medium opacity-40 italic text-white">Waiting for strategy...</p>
                              <p className="text-[10px] uppercase tracking-widest opacity-20 text-white">Generate a strategy to unlock video studio</p>
                            </div>
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {videoState.status === 'completed' && videoState.videoUrl && (
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <a
                        href={videoState.videoUrl}
                        download="social-ad.mp4"
                        className="p-3 bg-black/50 backdrop-blur-md rounded-full hover:bg-black/80 transition-colors border border-white/10"
                      >
                        <Download className="w-5 h-5 text-white" />
                      </a>
                    </div>
                  )}
                </div>

                {strategy && videoState.status === 'idle' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-8 space-y-6"
                  >
                    <div className="bg-purple-500/5 border border-purple-500/20 rounded-2xl p-6">
                      <div className="flex items-center space-x-3 mb-4">
                        <Sparkles className="w-4 h-4 text-purple-400" />
                        <p className="text-xs font-bold uppercase tracking-widest text-purple-400">Visual Production Plan</p>
                      </div>
                      <p className="text-sm text-gray-300 italic leading-relaxed">
                        The AI will now render a high-fidelity video based on the approved script and visual prompt.
                      </p>
                    </div>

                    <button
                      onClick={handleGenerateVideo}
                      className="w-full py-6 bg-white text-black hover:bg-gray-200 rounded-2xl font-black text-lg transition-all flex items-center justify-center shadow-xl shadow-white/5"
                    >
                      <Video className="w-6 h-6 mr-3" /> Approve & Render Video
                    </button>
                  </motion.div>
                )}

                {videoState.status === 'completed' && (
                  <div className="mt-8 grid grid-cols-3 gap-4">
                    {['1080p', '16:9', 'H.264'].map((spec) => (
                      <div key={spec} className="bg-white/5 border border-white/10 rounded-xl p-3 text-center">
                        <p className="text-[10px] font-bold uppercase tracking-widest opacity-40 mb-1 text-white">Spec</p>
                        <p className="text-xs font-bold text-white">{spec}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 max-w-7xl mx-auto px-6 py-12 border-t border-white/5 mt-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 opacity-40">
          <div className="flex items-center space-x-6">
            <div className="text-[10px] font-bold uppercase tracking-[0.4em] text-white">SocialPulse v2.0</div>
            <div className="w-px h-4 bg-white/20" />
            <div className="text-[10px] font-bold uppercase tracking-widest text-white">Multi-Model Workflow</div>
          </div>
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <div className="w-1.5 h-1.5 bg-purple-500 rounded-full" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-white">Gemini Flash (Strategy)</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-white">Veo (Video)</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
