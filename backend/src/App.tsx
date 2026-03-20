import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BrainCircuit, Briefcase, ChevronRight, Loader2, AlertCircle, CheckCircle2, Target, BookOpen, AlertTriangle } from 'lucide-react';

export default function App() {
  const [candidateData, setCandidateData] = useState('');
  const [targetRole, setTargetRole] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState('');

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!candidateData || !targetRole) {
      setError('Please provide both candidate data and a target role.');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          candidate_data: candidateData,
          target_role: targetRole,
        }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Failed to analyze data');
      }

      const data = await response.json();
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      <header className="bg-white border-b border-neutral-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <BrainCircuit className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-semibold tracking-tight">SkillForge AI</h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Input Section */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white rounded-2xl shadow-sm border border-neutral-200 p-6">
              <h2 className="text-lg font-medium mb-4 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-neutral-500" />
                Analysis Parameters
              </h2>
              
              <form onSubmit={handleAnalyze} className="space-y-4">
                <div>
                  <label htmlFor="targetRole" className="block text-sm font-medium text-neutral-700 mb-1">
                    Target Job Role
                  </label>
                  <input
                    id="targetRole"
                    type="text"
                    value={targetRole}
                    onChange={(e) => setTargetRole(e.target.value)}
                    placeholder="e.g. Senior Frontend Developer"
                    className="w-full px-4 py-2 bg-neutral-50 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="candidateData" className="block text-sm font-medium text-neutral-700 mb-1">
                    Candidate Data (Resume / Skills)
                  </label>
                  <textarea
                    id="candidateData"
                    value={candidateData}
                    onChange={(e) => setCandidateData(e.target.value)}
                    placeholder="Paste resume text, current skills, or diagnostic answers here..."
                    rows={8}
                    className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors outline-none resize-none"
                  />
                </div>

                {error && (
                  <div className="p-3 bg-red-50 text-red-700 rounded-xl text-sm flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                    <p>{error}</p>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 px-4 rounded-xl transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Analyzing Profile...
                    </>
                  ) : (
                    <>
                      Generate Roadmap
                      <ChevronRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-8">
            {loading ? (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-neutral-400 bg-white rounded-2xl border border-neutral-200 border-dashed">
                <Loader2 className="w-8 h-8 animate-spin mb-4 text-indigo-600" />
                <p>Processing candidate data and generating adaptive roadmap...</p>
              </div>
            ) : result ? (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                {/* Gap Analysis Overview */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white p-5 rounded-2xl border border-neutral-200 shadow-sm">
                    <div className="flex items-center gap-2 text-emerald-600 mb-3">
                      <CheckCircle2 className="w-5 h-5" />
                      <h3 className="font-medium">Strong Skills</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {result.gap_analysis.strong_skills.length > 0 ? (
                        result.gap_analysis.strong_skills.map((skill: string, i: number) => (
                          <span key={i} className="px-2.5 py-1 bg-emerald-50 text-emerald-700 text-xs font-medium rounded-md border border-emerald-100">
                            {skill}
                          </span>
                        ))
                      ) : (
                        <span className="text-sm text-neutral-500">None identified</span>
                      )}
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-neutral-200 shadow-sm">
                    <div className="flex items-center gap-2 text-amber-600 mb-3">
                      <AlertTriangle className="w-5 h-5" />
                      <h3 className="font-medium">Weak Skills</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {result.gap_analysis.weak_skills.length > 0 ? (
                        result.gap_analysis.weak_skills.map((skill: string, i: number) => (
                          <span key={i} className="px-2.5 py-1 bg-amber-50 text-amber-700 text-xs font-medium rounded-md border border-amber-100">
                            {skill}
                          </span>
                        ))
                      ) : (
                        <span className="text-sm text-neutral-500">None identified</span>
                      )}
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-2xl border border-neutral-200 shadow-sm">
                    <div className="flex items-center gap-2 text-red-600 mb-3">
                      <Target className="w-5 h-5" />
                      <h3 className="font-medium">Missing Skills</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {result.gap_analysis.missing_skills.length > 0 ? (
                        result.gap_analysis.missing_skills.map((skill: string, i: number) => (
                          <span key={i} className="px-2.5 py-1 bg-red-50 text-red-700 text-xs font-medium rounded-md border border-red-100">
                            {skill}
                          </span>
                        ))
                      ) : (
                        <span className="text-sm text-neutral-500">None identified</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Learning Roadmap */}
                <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
                  <div className="px-6 py-5 border-b border-neutral-200 bg-neutral-50/50 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-indigo-600" />
                    <h2 className="text-lg font-medium">Personalized Learning Roadmap</h2>
                  </div>
                  <div className="p-6">
                    <div className="space-y-8">
                      {result.learning_roadmap.map((stage: any, index: number) => (
                        <div key={index} className="relative pl-8 before:absolute before:inset-y-0 before:left-[11px] before:w-px before:bg-neutral-200 last:before:hidden">
                          <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-indigo-100 border-2 border-white flex items-center justify-center z-10">
                            <div className="w-2 h-2 rounded-full bg-indigo-600" />
                          </div>
                          
                          <div className="bg-neutral-50 rounded-xl p-5 border border-neutral-100">
                            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                              <h3 className="text-base font-semibold text-neutral-900">{stage.stage}</h3>
                              <span className="px-3 py-1 bg-white text-neutral-600 text-xs font-medium rounded-full border border-neutral-200 shadow-sm">
                                {stage.duration}
                              </span>
                            </div>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div>
                                <h4 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-2">Focus Skills</h4>
                                <div className="flex flex-wrap gap-1.5">
                                  {stage.focus_skills.map((skill: string, i: number) => (
                                    <span key={i} className="px-2 py-0.5 bg-indigo-50 text-indigo-700 text-xs rounded border border-indigo-100">
                                      {skill}
                                    </span>
                                  ))}
                                </div>
                              </div>
                              
                              <div>
                                <h4 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-2">Key Topics</h4>
                                <ul className="list-disc list-inside text-sm text-neutral-700 space-y-1">
                                  {stage.topics.map((topic: string, i: number) => (
                                    <li key={i}>{topic}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>

                            <div className="mt-6 pt-4 border-t border-neutral-200 grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div>
                                <h4 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-2">Resources</h4>
                                <ul className="space-y-1.5">
                                  {stage.resources.map((res: string, i: number) => (
                                    <li key={i} className="text-sm text-neutral-700 flex items-start gap-2">
                                      <span className="text-indigo-400 mt-0.5">•</span>
                                      <span>{res}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div>
                                <h4 className="text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-2">Projects</h4>
                                <ul className="space-y-1.5">
                                  {stage.projects.map((proj: string, i: number) => (
                                    <li key={i} className="text-sm text-neutral-700 flex items-start gap-2">
                                      <span className="text-emerald-400 mt-0.5">•</span>
                                      <span>{proj}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Adaptive Strategy */}
                <div className="bg-neutral-900 rounded-2xl p-6 text-neutral-100 shadow-lg">
                  <h2 className="text-lg font-medium mb-6 flex items-center gap-2">
                    <BrainCircuit className="w-5 h-5 text-indigo-400" />
                    Adaptive Learning Strategy
                  </h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <h3 className="text-sm font-medium text-emerald-400">Fast Learners</h3>
                      <p className="text-sm text-neutral-400 leading-relaxed">{result.adaptive_strategy.fast_learners}</p>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-sm font-medium text-amber-400">Slow Learners</h3>
                      <p className="text-sm text-neutral-400 leading-relaxed">{result.adaptive_strategy.slow_learners}</p>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-sm font-medium text-red-400">Failure Handling</h3>
                      <p className="text-sm text-neutral-400 leading-relaxed">{result.adaptive_strategy.failure_handling}</p>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t border-neutral-800">
                    <h3 className="text-sm font-medium text-neutral-300 mb-3">Checkpoints & Re-evaluation</h3>
                    <div className="flex flex-wrap gap-2">
                      {result.adaptive_strategy.checkpoints.map((cp: string, i: number) => (
                        <span key={i} className="px-3 py-1.5 bg-neutral-800 text-neutral-300 text-xs rounded-lg border border-neutral-700">
                          {cp}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </motion.div>
            ) : (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-neutral-400 bg-white rounded-2xl border border-neutral-200 border-dashed p-8 text-center">
                <div className="w-16 h-16 bg-neutral-50 rounded-full flex items-center justify-center mb-4">
                  <Target className="w-8 h-8 text-neutral-300" />
                </div>
                <h3 className="text-lg font-medium text-neutral-900 mb-2">Ready for Analysis</h3>
                <p className="max-w-md">Enter the candidate's data and the target role to generate a personalized learning roadmap and skill gap analysis.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

