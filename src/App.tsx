import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Rocket, 
  Target, 
  Lightbulb, 
  BarChart3, 
  ShieldAlert, 
  TrendingUp, 
  CheckCircle2, 
  ArrowRight, 
  Loader2, 
  ChevronRight,
  Info,
  AlertTriangle,
  Zap,
  ListChecks,
  Compass,
  FileText,
  HelpCircle,
  RefreshCw
} from 'lucide-react';
import { analyzeStartupIdea, AnalysisResult } from './lib/gemini';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const PAGES = [
  { id: 'overview', title: 'Idea Overview', icon: Rocket },
  { id: 'market', title: 'Market & Competitors', icon: BarChart3 },
  { id: 'swot', title: 'SWOT Analysis', icon: ShieldAlert },
  { id: 'risk', title: 'Risk Assessment', icon: AlertTriangle },
  { id: 'strategy', title: 'Strategy & Improvements', icon: Zap },
  { id: 'readiness', title: 'Readiness Score', icon: TrendingUp },
  { id: 'action', title: 'Action Plan', icon: ListChecks },
];

export default function App() {
  const [idea, setIdea] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [activePage, setActivePage] = useState('overview');
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!idea.trim()) return;
    setIsAnalyzing(true);
    setError(null);
    try {
      const data = await analyzeStartupIdea(idea);
      setResult(data);
      setActivePage('overview');
    } catch (err) {
      console.error(err);
      setError('Failed to analyze the idea. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const reset = () => {
    setResult(null);
    setIdea('');
    setActivePage('overview');
  };

  if (!result) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-zinc-50">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl w-full text-center space-y-8"
        >
          <div className="flex justify-center">
            <div className="w-16 h-16 bg-zinc-900 rounded-2xl flex items-center justify-center text-white shadow-xl">
              <Compass className="w-8 h-8" />
            </div>
          </div>
          
          <div className="space-y-4">
            <h1 className="text-5xl font-serif italic tracking-tight text-zinc-900">
              Foundry
            </h1>
            <p className="text-xl text-zinc-500 font-light max-w-lg mx-auto">
              Transform your spark into a structured business roadmap. Professional startup analysis in seconds.
            </p>
          </div>

          <div className="relative group">
            <textarea
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder="Describe your startup idea in detail..."
              className="w-full h-48 p-6 bg-white border border-zinc-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-zinc-900 focus:border-transparent outline-none transition-all resize-none text-lg"
            />
            <div className="absolute bottom-4 right-4 flex items-center gap-3">
              <button
                onClick={handleAnalyze}
                disabled={isAnalyzing || !idea.trim()}
                className="px-6 py-3 bg-zinc-900 text-white rounded-xl font-medium flex items-center gap-2 hover:bg-zinc-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    Analyze Idea
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-red-500 text-sm font-medium">{error}</p>
          )}

          <div className="grid grid-cols-3 gap-4 pt-8 border-t border-zinc-200">
            <div className="text-center">
              <p className="text-2xl font-serif italic text-zinc-900">7</p>
              <p className="text-xs uppercase tracking-widest text-zinc-400 font-semibold">Deep Sections</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-serif italic text-zinc-900">AI</p>
              <p className="text-xs uppercase tracking-widest text-zinc-400 font-semibold">Driven Insights</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-serif italic text-zinc-900">100%</p>
              <p className="text-xs uppercase tracking-widest text-zinc-400 font-semibold">Actionable</p>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 flex">
      {/* Sidebar */}
      <aside className="w-80 bg-white border-r border-zinc-200 flex flex-col sticky top-0 h-screen">
        <div className="p-8 border-bottom border-zinc-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-zinc-900 rounded-lg flex items-center justify-center text-white">
              <Compass className="w-4 h-4" />
            </div>
            <span className="font-serif italic text-xl tracking-tight">Foundry</span>
          </div>
          <button 
            onClick={reset}
            className="p-2 hover:bg-zinc-100 rounded-lg text-zinc-400 transition-colors"
            title="New Analysis"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {PAGES.map((page) => {
            const Icon = page.icon;
            const isActive = activePage === page.id;
            return (
              <button
                key={page.id}
                onClick={() => setActivePage(page.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all group",
                  isActive 
                    ? "bg-zinc-900 text-white shadow-md" 
                    : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900"
                )}
              >
                <Icon className={cn("w-4 h-4", isActive ? "text-white" : "text-zinc-400 group-hover:text-zinc-900")} />
                {page.title}
                {isActive && (
                  <motion.div 
                    layoutId="active-pill"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-white"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-6 border-t border-zinc-100">
          <div className="bg-zinc-50 rounded-2xl p-4 space-y-3">
            <div className="flex items-center gap-2 text-zinc-900 font-semibold text-sm">
              <HelpCircle className="w-4 h-4" />
              Follow-up Questions
            </div>
            <ul className="space-y-2">
              {result.followUpQuestions.map((q, i) => (
                <li key={i} className="text-xs text-zinc-500 leading-relaxed italic">
                  "{q}"
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-12"
            >
              {activePage === 'overview' && (
                <div className="space-y-12">
                  <SectionHeader 
                    title="Startup Idea Overview" 
                    subtitle="A foundational analysis of your business concept and market fit."
                  />
                  
                  <div className="grid grid-cols-1 gap-8">
                    <Card title="Business Idea Summary" icon={FileText}>
                      <p className="text-zinc-600 leading-relaxed">{result.page1.summary}</p>
                      <div className="grid grid-cols-2 gap-6 mt-6">
                        <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-100">
                          <h4 className="text-xs uppercase tracking-widest font-bold text-zinc-400 mb-2">The Problem</h4>
                          <p className="text-sm text-zinc-700">{result.page1.problem}</p>
                        </div>
                        <div className="p-4 bg-zinc-900 rounded-xl text-white">
                          <h4 className="text-xs uppercase tracking-widest font-bold text-zinc-400 mb-2">The Solution</h4>
                          <p className="text-sm text-zinc-200">{result.page1.solution}</p>
                        </div>
                      </div>
                    </Card>

                    <div className="grid grid-cols-2 gap-8">
                      <Card title="Target Market" icon={Target}>
                        <div className="space-y-4">
                          <div>
                            <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Customers</span>
                            <p className="text-sm text-zinc-700 mt-1">{result.page1.targetMarket.customers}</p>
                          </div>
                          <div>
                            <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Demographics</span>
                            <p className="text-sm text-zinc-700 mt-1">{result.page1.targetMarket.demographics}</p>
                          </div>
                          <div>
                            <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Demand</span>
                            <p className="text-sm text-zinc-700 mt-1">{result.page1.targetMarket.demand}</p>
                          </div>
                        </div>
                      </Card>

                      <Card title="Value Proposition" icon={Zap}>
                        <div className="space-y-4">
                          <div>
                            <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Uniqueness</span>
                            <p className="text-sm text-zinc-700 mt-1">{result.page1.valueProp.unique}</p>
                          </div>
                          <div>
                            <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Key Benefits</span>
                            <p className="text-sm text-zinc-700 mt-1">{result.page1.valueProp.benefits}</p>
                          </div>
                        </div>
                      </Card>
                    </div>
                  </div>
                </div>
              )}

              {activePage === 'market' && (
                <div className="space-y-12">
                  <SectionHeader 
                    title="Market & Competitor Analysis" 
                    subtitle="Understanding the landscape and identifying your competitive edge."
                  />
                  
                  <div className="grid grid-cols-1 gap-8">
                    <Card title="Industry Overview" icon={BarChart3}>
                      <div className="grid grid-cols-3 gap-6">
                        <div>
                          <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Category</h4>
                          <p className="text-sm text-zinc-700 mt-1">{result.page2.industry.category}</p>
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Trends</h4>
                          <p className="text-sm text-zinc-700 mt-1">{result.page2.industry.trends}</p>
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Growth</h4>
                          <p className="text-sm text-zinc-700 mt-1">{result.page2.industry.growth}</p>
                        </div>
                      </div>
                    </Card>

                    <Card title="Competitor Analysis" icon={ShieldAlert}>
                      <div className="space-y-6">
                        <div>
                          <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Key Players</h4>
                          <p className="text-sm text-zinc-700 mt-1">{result.page2.competitors.list}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-6">
                          <div className="p-4 bg-zinc-50 rounded-xl">
                            <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Comparison</h4>
                            <p className="text-sm text-zinc-700 mt-1">{result.page2.competitors.comparison}</p>
                          </div>
                          <div className="p-4 bg-emerald-50 rounded-xl">
                            <h4 className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Market Gaps</h4>
                            <p className="text-sm text-zinc-700 mt-1">{result.page2.competitors.gaps}</p>
                          </div>
                        </div>
                      </div>
                    </Card>

                    <Card title="Market Opportunity" icon={TrendingUp}>
                      <div className="grid grid-cols-3 gap-6">
                        <div>
                          <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Potential Size</h4>
                          <p className="text-sm text-zinc-700 mt-1">{result.page2.opportunity.size}</p>
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Expansion</h4>
                          <p className="text-sm text-zinc-700 mt-1">{result.page2.opportunity.expansion}</p>
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Future Outlook</h4>
                          <p className="text-sm text-zinc-700 mt-1">{result.page2.opportunity.future}</p>
                        </div>
                      </div>
                    </Card>
                  </div>
                </div>
              )}

              {activePage === 'swot' && (
                <div className="space-y-12">
                  <SectionHeader 
                    title="SWOT Analysis" 
                    subtitle="A detailed look at internal strengths and external opportunities."
                  />
                  
                  <div className="grid grid-cols-2 gap-8">
                    <SwotCard title="Strengths" items={result.page3.swot.strengths} type="strength" />
                    <SwotCard title="Weaknesses" items={result.page3.swot.weaknesses} type="weakness" />
                    <SwotCard title="Opportunities" items={result.page3.swot.opportunities} type="opportunity" />
                    <SwotCard title="Threats" items={result.page3.swot.threats} type="threat" />
                  </div>
                </div>
              )}

              {activePage === 'risk' && (
                <div className="space-y-12">
                  <SectionHeader 
                    title="Risk Assessment" 
                    subtitle="Identifying potential hurdles and classifying their impact."
                  />
                  
                  <div className="grid grid-cols-1 gap-6">
                    <RiskRow title="Financial Risks" data={result.page4.risks.financial} />
                    <RiskRow title="Market Risks" data={result.page4.risks.market} />
                    <RiskRow title="Operational Risks" data={result.page4.risks.operational} />
                    <RiskRow title="Legal & Regulatory" data={result.page4.risks.legal} />
                  </div>
                </div>
              )}

              {activePage === 'strategy' && (
                <div className="space-y-12">
                  <SectionHeader 
                    title="Strategy & Improvement" 
                    subtitle="Practical suggestions to refine your model and accelerate growth."
                  />
                  
                  <div className="grid grid-cols-1 gap-8">
                    <Card title="Business Model Suggestions" icon={Compass}>
                      <p className="text-zinc-600 leading-relaxed">{result.page5.suggestions.businessModel}</p>
                    </Card>
                    <Card title="Marketing Strategy" icon={Target}>
                      <p className="text-zinc-600 leading-relaxed">{result.page5.suggestions.marketing}</p>
                    </Card>
                    <Card title="Product/Service Improvement" icon={Zap}>
                      <p className="text-zinc-600 leading-relaxed">{result.page5.suggestions.product}</p>
                    </Card>
                  </div>
                </div>
              )}

              {activePage === 'readiness' && (
                <div className="space-y-12">
                  <SectionHeader 
                    title="Startup Readiness Score" 
                    subtitle="Our evaluation of your idea's potential for success."
                  />
                  
                  <div className="grid grid-cols-1 gap-12">
                    <div className="flex items-center justify-center py-12 bg-white rounded-3xl border border-zinc-200 shadow-sm relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-full h-1 bg-zinc-100">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${result.page6.readiness.score}%` }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                          className="h-full bg-zinc-900"
                        />
                      </div>
                      <div className="text-center space-y-4">
                        <motion.div 
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          className="text-9xl font-serif italic text-zinc-900"
                        >
                          {result.page6.readiness.score}
                        </motion.div>
                        <p className="text-xs uppercase tracking-[0.2em] font-bold text-zinc-400">Total Readiness Score</p>
                        <div className={cn(
                          "inline-flex items-center px-4 py-2 rounded-full text-sm font-bold uppercase tracking-wider",
                          result.page6.readiness.recommendation === 'Highly Promising' ? "bg-emerald-100 text-emerald-700" :
                          result.page6.readiness.recommendation === 'Needs Improvement' ? "bg-amber-100 text-amber-700" :
                          "bg-red-100 text-red-700"
                        )}>
                          {result.page6.readiness.recommendation}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-8">
                      <ScoreMetric label="Innovation" value={result.page6.readiness.innovation} />
                      <ScoreMetric label="Market Demand" value={result.page6.readiness.demand} />
                      <ScoreMetric label="Competitive Edge" value={result.page6.readiness.advantage} />
                      <ScoreMetric label="Feasibility" value={result.page6.readiness.feasibility} />
                      <ScoreMetric label="Scalability" value={result.page6.readiness.scalability} />
                    </div>
                  </div>
                </div>
              )}

              {activePage === 'action' && (
                <div className="space-y-12">
                  <SectionHeader 
                    title="Action Plan for Founder" 
                    subtitle="A step-by-step roadmap to bring your vision to life."
                  />
                  
                  <div className="space-y-4">
                    {result.page7.actionPlan.map((step, i) => (
                      <motion.div 
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-start gap-6 p-6 bg-white rounded-2xl border border-zinc-200 shadow-sm group hover:border-zinc-900 transition-colors"
                      >
                        <div className="w-10 h-10 rounded-full bg-zinc-50 flex items-center justify-center text-zinc-400 font-serif italic text-lg group-hover:bg-zinc-900 group-hover:text-white transition-colors shrink-0">
                          {i + 1}
                        </div>
                        <p className="text-zinc-700 leading-relaxed pt-2">{step}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

function SectionHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="space-y-2">
      <h2 className="text-4xl font-serif italic text-zinc-900">{title}</h2>
      <p className="text-zinc-500 font-light text-lg">{subtitle}</p>
    </div>
  );
}

function Card({ title, icon: Icon, children }: { title: string; icon: any; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-3xl p-8 border border-zinc-200 shadow-sm space-y-6">
      <div className="flex items-center gap-3 border-b border-zinc-100 pb-4">
        <div className="p-2 bg-zinc-50 rounded-lg">
          <Icon className="w-5 h-5 text-zinc-900" />
        </div>
        <h3 className="font-semibold text-zinc-900">{title}</h3>
      </div>
      {children}
    </div>
  );
}

function SwotCard({ title, items, type }: { title: string; items: string[]; type: 'strength' | 'weakness' | 'opportunity' | 'threat' }) {
  const colors = {
    strength: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    weakness: 'bg-red-50 text-red-700 border-red-100',
    opportunity: 'bg-blue-50 text-blue-700 border-blue-100',
    threat: 'bg-amber-50 text-amber-700 border-amber-100',
  };

  return (
    <div className={cn("rounded-3xl p-8 border space-y-6", colors[type])}>
      <h3 className="font-bold uppercase tracking-widest text-xs opacity-60">{title}</h3>
      <ul className="space-y-3">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-3 text-sm leading-relaxed">
            <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 opacity-40" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function RiskRow({ title, data }: { title: string; data: { desc: string; level: string } }) {
  const levelColors = {
    Low: 'bg-emerald-100 text-emerald-700',
    Medium: 'bg-amber-100 text-amber-700',
    High: 'bg-red-100 text-red-700',
  };

  return (
    <div className="flex items-center gap-6 p-6 bg-white rounded-2xl border border-zinc-200 shadow-sm">
      <div className="w-48 shrink-0">
        <h4 className="text-sm font-bold text-zinc-900">{title}</h4>
      </div>
      <div className="flex-1">
        <p className="text-sm text-zinc-500">{data.desc}</p>
      </div>
      <div className="w-32 flex justify-end">
        <span className={cn(
          "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
          levelColors[data.level as keyof typeof levelColors] || 'bg-zinc-100 text-zinc-500'
        )}>
          {data.level}
        </span>
      </div>
    </div>
  );
}

function ScoreMetric({ label, value }: { label: string; value: number }) {
  return (
    <div className="space-y-3">
      <div className="flex justify-between items-end">
        <span className="text-xs font-bold text-zinc-400 uppercase tracking-widest">{label}</span>
        <span className="text-lg font-serif italic text-zinc-900">{value}%</span>
      </div>
      <div className="h-1.5 bg-zinc-100 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1, delay: 0.5 }}
          className="h-full bg-zinc-900"
        />
      </div>
    </div>
  );
}
