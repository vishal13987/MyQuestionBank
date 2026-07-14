import { useState, useMemo } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  BookOpen, 
  HelpCircle, 
  FileText, 
  Code, 
  Map, 
  Layers, 
  Sparkles,
  BookMarked
} from 'lucide-react';

import { FLASHCARDS } from './data/questions';

export default function App() {
  // --- STATE DECLARATIONS ---
  const [activeCardId, setActiveCardId] = useState<string>(FLASHCARDS[0]?.id || '');
  const [activeTab, setActiveTab] = useState<'deep' | 'code' | 'diagram'>('deep');
  const [copied, setCopied] = useState<boolean>(false);

  // --- MEMOIZED DERIVED VALUES ---
  const activeCard = useMemo(() => {
    return FLASHCARDS.find(c => c.id === activeCardId) || FLASHCARDS[0];
  }, [activeCardId]);

  const activeCardIndex = useMemo(() => {
    return FLASHCARDS.findIndex(c => c.id === activeCardId);
  }, [activeCardId]);

  // --- NAVIGATION HANDLERS ---
  const handlePrev = () => {
    const prevIndex = (activeCardIndex - 1 + FLASHCARDS.length) % FLASHCARDS.length;
    setActiveCardId(FLASHCARDS[prevIndex].id);
  };

  const handleNext = () => {
    const nextIndex = (activeCardIndex + 1) % FLASHCARDS.length;
    setActiveCardId(FLASHCARDS[nextIndex].id);
  };

  // --- CLIPBOARD HELPER ---
  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="app-root" className="min-h-screen bg-zinc-950 text-zinc-100 font-sans flex flex-col antialiased selection:bg-purple-600 selection:text-white">
      
      {/* --- HEADER --- */}
      <header id="app-header" className="border-b border-zinc-900 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-50 px-4 py-4 md:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-400">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg md:text-xl font-display font-bold tracking-tight bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">
                  SWE Interview Flashcards
                </h1>
                <span className="text-[10px] uppercase font-mono tracking-wider px-2 py-0.5 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-400 font-semibold">
                  Syllabus Bank
                </span>
              </div>
              <p className="text-xs text-zinc-400 mt-0.5">
                Senior & Staff engineering concepts in clean, straightforward guides
              </p>
            </div>
          </div>
          
          <div className="text-right hidden sm:block">
            <span className="text-xs text-zinc-500 font-mono">
              Total Cards: <strong className="text-purple-400 font-semibold">{FLASHCARDS.length}</strong>
            </span>
          </div>
        </div>
      </header>

      {/* --- CORE SPLIT-PANEL INTERFACE --- */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8 flex flex-col lg:flex-row gap-8">
        
        {/* --- LEFT SIDEBAR: LIST OF ALL FLASHCARDS --- */}
        <section id="questions-sidebar" className="w-full lg:w-80 shrink-0 flex flex-col gap-4">
          <div className="bg-zinc-900/30 border border-zinc-900 rounded-2xl p-4 flex flex-col gap-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-400 font-display flex items-center gap-2 px-1">
              <Layers className="w-4 h-4 text-purple-400" />
              Syllabus Questions ({FLASHCARDS.length})
            </h2>
            
            <div className="flex flex-col gap-1.5 max-h-[300px] lg:max-h-[620px] overflow-y-auto pr-1">
              {FLASHCARDS.map((card, idx) => {
                const isActive = card.id === activeCardId;
                return (
                  <button
                    key={card.id}
                    onClick={() => setActiveCardId(card.id)}
                    className={`w-full text-left p-3 rounded-xl border transition-all flex flex-col gap-1 hover:bg-zinc-900/50 cursor-pointer ${
                      isActive 
                        ? 'bg-zinc-900 border-purple-500/50 text-zinc-50 shadow-md shadow-purple-950/10' 
                        : 'bg-zinc-950/60 border-zinc-900 text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-[9px] font-mono tracking-wider font-semibold">
                      <span className="text-purple-400 font-bold">#{idx + 1}</span>
                      <span className="text-zinc-500">•</span>
                      <span className="text-zinc-400 line-clamp-1 uppercase">{card.category}</span>
                    </div>
                    <span className="text-xs font-semibold leading-snug line-clamp-2">
                      {card.question}
                    </span>
                    <div className="mt-1">
                      <span className={`text-[8px] font-mono px-1.5 py-0.5 rounded ${
                        card.difficulty === 'Junior' ? 'bg-emerald-500/10 text-emerald-400' :
                        card.difficulty === 'Mid' ? 'bg-amber-500/10 text-amber-400' :
                        'bg-purple-500/10 text-purple-400 font-bold'
                      }`}>
                        {card.difficulty}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* --- RIGHT PANEL: DETAILED CARD EXPLORER --- */}
        <section id="card-viewer" className="flex-1 flex flex-col gap-6">
          
          {/* Active Title and Navigation Header */}
          <div className="bg-zinc-900/20 border border-zinc-900 rounded-xl p-4 flex items-center justify-between text-xs text-zinc-400 shadow-sm">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>
                Exploring card <strong className="text-zinc-200 font-mono">{activeCardIndex + 1}</strong> of <strong className="text-zinc-200 font-mono">{FLASHCARDS.length}</strong>
              </span>
            </div>
            
            {/* Quick Carousel Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="p-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
                title="Previous Question"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="p-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
                title="Next Question"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Core Content Layout */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 md:p-8 flex flex-col gap-6 shadow-xl relative overflow-hidden">
            
            {/* Background Accent Mesh */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

            {/* Tags and Badges Header */}
            <div className="flex items-center flex-wrap gap-2 pb-4 border-b border-zinc-800/60">
              <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-lg bg-zinc-950 border border-zinc-850 text-zinc-300 font-semibold">
                {activeCard.category}
              </span>
              <span className={`text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-lg border font-semibold ${
                activeCard.difficulty === 'Junior' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' :
                activeCard.difficulty === 'Mid' ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' :
                'bg-purple-500/10 border-purple-500/20 text-purple-400'
              }`}>
                {activeCard.difficulty}
              </span>
            </div>

            {/* MAIN QUESTION DISPLAY */}
            <div className="space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-wider text-purple-400 font-bold">INTERVIEW QUESTION</span>
              <h1 className="text-xl md:text-2xl font-display font-bold leading-tight tracking-tight text-zinc-50">
                {activeCard.question}
              </h1>
            </div>

            {/* CORE BULLET ANSWER SUMMARY */}
            <div className="bg-purple-950/15 border border-purple-900/30 rounded-xl p-5 md:p-6 space-y-3">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-purple-400" />
                <h3 className="text-xs uppercase font-mono tracking-wider text-purple-300 font-bold">
                  Core Answer (Simple Summary)
                </h3>
              </div>
              <div className="text-sm md:text-base text-zinc-200 leading-relaxed font-normal whitespace-pre-line">
                {activeCard.answer}
              </div>
            </div>

            {/* TABBED BLOCK FOR EXTENSIONS (DEEP-DIVE, CODE, ARCHITECTURE) */}
            {(activeCard.detailedExplanation || activeCard.codeSnippet || activeCard.diagram) && (
              <div className="space-y-4">
                
                {/* Horizontal Tab Selector */}
                <div className="flex flex-wrap gap-1 bg-zinc-950 p-1 rounded-xl border border-zinc-850">
                  {activeCard.detailedExplanation && (
                    <button
                      onClick={() => setActiveTab('deep')}
                      className={`flex-1 min-w-[90px] flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        activeTab === 'deep'
                          ? 'bg-zinc-850 text-indigo-400 border border-zinc-700/60 shadow-sm font-bold'
                          : 'text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      <FileText className="w-3.5 h-3.5" />
                      <span>Deep Dive</span>
                    </button>
                  )}

                  {activeCard.codeSnippet && (
                    <button
                      onClick={() => setActiveTab('code')}
                      className={`flex-1 min-w-[90px] flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        activeTab === 'code'
                          ? 'bg-zinc-850 text-emerald-400 border border-zinc-700/60 shadow-sm font-bold'
                          : 'text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      <Code className="w-3.5 h-3.5" />
                      <span>Code Solution</span>
                    </button>
                  )}

                  {activeCard.diagram && (
                    <button
                      onClick={() => setActiveTab('diagram')}
                      className={`flex-1 min-w-[90px] flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        activeTab === 'diagram'
                          ? 'bg-zinc-850 text-amber-400 border border-zinc-700/60 shadow-sm font-bold'
                          : 'text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      <Map className="w-3.5 h-3.5" />
                      <span>System Design</span>
                    </button>
                  )}
                </div>

                {/* Tab Output Box */}
                <div className="bg-zinc-950/60 rounded-xl p-5 border border-zinc-850 min-h-[180px]">
                  
                  {activeTab === 'deep' && activeCard.detailedExplanation && (
                    <div className="space-y-2.5 leading-relaxed text-zinc-300">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-indigo-400 font-bold">SENIOR INTERVIEW EXPLANATION</p>
                      <div className="whitespace-pre-line text-xs md:text-sm text-zinc-200">
                        {activeCard.detailedExplanation}
                      </div>
                    </div>
                  )}

                  {activeTab === 'code' && activeCard.codeSnippet && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <p className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-bold">PRACTICAL IMPLEMENTATION</p>
                        <button
                          onClick={() => handleCopyCode(activeCard.codeSnippet || '')}
                          className="text-[10px] text-zinc-400 hover:text-zinc-200 font-mono flex items-center gap-1 hover:underline cursor-pointer"
                        >
                          {copied ? 'Copied!' : 'Copy Code'}
                        </button>
                      </div>
                      <pre className="font-mono text-xs bg-zinc-900 border border-zinc-850 rounded-lg p-4 text-emerald-300 overflow-x-auto select-all leading-relaxed max-h-[300px]">
                        <code>{activeCard.codeSnippet}</code>
                      </pre>
                    </div>
                  )}

                  {activeTab === 'diagram' && activeCard.diagram && (
                    <div className="space-y-3">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold">ARCHITECTURAL DESIGN LAYOUT</p>
                      <pre className="font-mono text-xs bg-zinc-900 border border-zinc-850 rounded-lg p-4 text-amber-300 overflow-x-auto leading-normal">
                        <code>{activeCard.diagram}</code>
                      </pre>
                    </div>
                  )}

                </div>

              </div>
            )}

            {/* Pill Tags Footer */}
            <div className="border-t border-zinc-800/60 pt-4 mt-2 flex flex-wrap gap-1.5">
              <span className="text-[10px] font-mono font-bold text-zinc-500 uppercase flex items-center gap-1 mr-1">
                <BookMarked className="w-3 h-3" /> Tags:
              </span>
              {activeCard.tags.map(tag => (
                <span 
                  key={tag} 
                  className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium bg-zinc-950 text-zinc-400 border border-zinc-850"
                >
                  #{tag}
                </span>
              ))}
            </div>

          </div>

          {/* LOWER CAROUSEL CONTROL BLOCK */}
          <div id="lower-navigator" className="bg-zinc-900/30 border border-zinc-900 rounded-xl p-4 flex items-center justify-between shadow-sm">
            <button
              onClick={handlePrev}
              className="px-4 py-2 rounded-xl bg-zinc-950 hover:bg-zinc-850 border border-zinc-850 text-zinc-300 hover:text-zinc-100 text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous Card</span>
            </button>

            <span className="text-xs text-zinc-400 font-medium hidden sm:inline">
              Card <strong className="text-zinc-200 font-mono">{activeCardIndex + 1}</strong> of <strong className="text-zinc-200 font-mono">{FLASHCARDS.length}</strong>
            </span>

            <button
              onClick={handleNext}
              className="px-4 py-2 rounded-xl bg-zinc-950 hover:bg-zinc-850 border border-zinc-850 text-zinc-300 hover:text-zinc-100 text-xs font-semibold flex items-center gap-1 cursor-pointer transition-colors"
            >
              <span>Next Card</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

        </section>

      </main>

      {/* --- FOOTER --- */}
      <footer id="app-footer" className="bg-zinc-950 border-t border-zinc-900 text-zinc-600 text-xs py-6 px-4 md:px-8 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <p>© 2026 SWE Interview Preparation. Designed for senior, staff, and principal engineering roles.</p>
          <div className="flex gap-4">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400" /> Junior Syllabus
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-400" /> Mid Syllabus
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-purple-400" /> Staff / Senior (10+ YOE)
            </span>
          </div>
        </div>
      </footer>

    </div>
  );
}
