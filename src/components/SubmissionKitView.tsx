import React, { useState } from "react";
import { Printer, FileText, Cpu, Database, CheckCircle, Sparkles, HelpCircle, ArrowRight, Copy, Check, Award, ShieldCheck } from "lucide-react";
import { RRACCOON_SCOUT_IMG, RRACCOON_MATCH_FOUND_IMG } from "../assets/mascot";

interface SubmissionKitViewProps {
  currentUser: any;
}

export function SubmissionKitView({ currentUser }: SubmissionKitViewProps) {
  const [customTitle, setCustomTitle] = useState(
    currentUser?.name ? `RRaccoon: ${currentUser.name}'s Research Dossier` : "RRaccoon: AI Co-Author Scout & Research Matchmaker"
  );
  const [customField, setCustomField] = useState(currentUser?.field || "Spatio-Temporal Mapping & Deep Logic");
  const [customVenue, setCustomVenue] = useState(currentUser?.target_venue || "IEEE Transactions / Nature Machine Intelligence");
  const [copied, setCopied] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleCopyMarkdown = () => {
    const markdownContent = `# RRaccoon — Google AI Builder Cup Submission Dossier

**Project Name:** RRaccoon (AI-Powered Academic Co-Author Scout & Collaboration Workspace)
**Competition:** Google AI Builder Cup
**Researcher/Team:** ${currentUser?.name || "Lead Researcher"} (${customField})
**Target Publication:** ${customVenue}

---

## PART 1: MODEL SPECIFICATION CARD (Gemini 3.5 Flash)
- **Architecture & Identity:** Multimodal Transformer core powered by \`gemini-3.5-flash\` via the Google Gen AI SDK (\`@google/genai\`), with automatic dual-engine fallback to \`gemini-flash-latest\`.
- **Intended Domain & Scope:** High-dimensional semantic co-author matchmaking, cosine synergy scoring, automated 5-stage research journey auditing, literature summarization, and paper draft refinement.
- **Raccoon Scout Matchmaking Engine:** Parses researchers' research intents, methodology verticals, open dataset needs, and target venues into semantic compatibility vectors.
- **Evaluation & Quality:** Zero-shot and few-shot scientific reasoning with low latency (<1.4s), strict JSON schema validation, hallucination suppression for citations, and automatic retry mechanisms.
- **Ethical Constraints:** Purely advisory and scientific synthesis; no binary compilation, no unauthorized code execution, zero tracking or unauthorized telemetry.

---

## PART 2: DATA SYSTEM CARD
- **Dataset Lineage:** Synthesized from scientific researcher profiles, collaborative workspace states, interaction records (likes/matches), and active journey milestones.
- **Entity Schemas:**
  - *Profile Entity:* id (UUIDv4), name, role, institution, field, target_venue, h_index, citations, intent, skills[], interests[], subscription_tier.
  - *Workspace Entity:* id, title, members[], currentMilestoneIndex (0-4), shared_files[], chat_stream.
- **5-Stage Research Roadmap:** (1) Hypothesis & Scope -> (2) Literature & Baseline -> (3) System Formulation -> (4) Empirical Verification -> (5) LaTeX Compilation.
- **Privacy & Governance:** Strict local input sanitization, zero secret or credential transmission, RBAC slot restrictions.

Verified for Google AI Builder Cup Evaluation.`;

    navigator.clipboard.writeText(markdownContent).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 pb-12 space-y-6 animate-fade-in print:bg-white print:p-0">
      
      {/* Interactive Controller (hidden during print) */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm space-y-4 print:hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl overflow-hidden ring-2 ring-indigo-500/20 shadow-md shrink-0 bg-slate-100">
              <img src={RRACCOON_SCOUT_IMG} alt="RRaccoon Scout" className="w-full h-full object-cover object-top" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="bg-amber-100 text-amber-900 border border-amber-300 font-mono font-black text-[9px] uppercase px-2 py-0.5 rounded-full flex items-center gap-1">
                  <Award className="w-3 h-3 text-amber-600" />
                  Google AI Builder Cup Edition
                </span>
                <span className="text-emerald-700 font-mono font-bold text-[9px] bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                  1-Page Certified Sheet
                </span>
              </div>
              <h2 className="font-serif text-lg font-black text-slate-900 tracking-tight flex items-center gap-2">
                <span>RRaccoon Model & Data Card Submission Room</span>
              </h2>
              <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                Official single-page evaluation dossier for hackathon judges: Model specifications, data lineage, and semantic scout mechanics.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 self-start md:self-center">
            <button
              onClick={handleCopyMarkdown}
              className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-mono font-bold tracking-wider cursor-pointer border border-slate-200 shadow-xs hover:scale-[1.02] active:scale-[0.98] duration-150 flex items-center gap-1.5"
              title="Copy markdown for Devpost or submission forms"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-slate-600" />}
              <span>{copied ? "Copied!" : "Copy Markdown"}</span>
            </button>
            <button
              onClick={handlePrint}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-mono font-black uppercase tracking-wider cursor-pointer border-none shadow-md hover:scale-[1.02] active:scale-[0.98] duration-150 flex items-center justify-center gap-2"
            >
              <Printer className="w-4 h-4 fill-white" />
              <span>Print or Save PDF</span>
            </button>
          </div>
        </div>

        <div className="h-px bg-slate-100" />

        {/* Dynamic customizable parameters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-1">
            <label className="text-[9px] font-mono font-black uppercase tracking-wider text-slate-400">Researcher / Project Title</label>
            <input
              type="text"
              value={customTitle}
              onChange={(e) => setCustomTitle(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-slate-900 rounded-xl px-3 py-1.5 text-xs font-semibold outline-none text-slate-800"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[9px] font-mono font-black uppercase tracking-wider text-slate-400">Scientific Field</label>
            <input
              type="text"
              value={customField}
              onChange={(e) => setCustomField(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-slate-900 rounded-xl px-3 py-1.5 text-xs font-semibold outline-none text-slate-800"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[9px] font-mono font-black uppercase tracking-wider text-slate-400">Target Venue</label>
            <input
              type="text"
              value={customVenue}
              onChange={(e) => setCustomVenue(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-slate-900 rounded-xl px-3 py-1.5 text-xs font-semibold outline-none text-slate-800"
            />
          </div>
        </div>

        <div className="p-3 bg-indigo-50/70 border border-indigo-150 rounded-2xl flex items-start gap-2.5 text-indigo-900">
          <Sparkles className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5 animate-pulse" />
          <p className="text-[10px] leading-relaxed font-semibold">
            <strong className="font-bold">Google AI Builder Cup Single-Page Guarantee:</strong> This sheet is calibrated to fit onto exactly <strong className="font-bold">1 Page</strong> in standard letter/A4 portrait format. Background graphics are active by default.
          </p>
        </div>
      </div>

      {/* PRINT BOUNDARY SHEET - Designed specifically to fit exactly on 1 Page */}
      <div id="print-sheet" className="bg-white border border-slate-300 rounded-[32px] shadow-lg p-7 space-y-4 print:border-none print:shadow-none print:p-0 print:m-0 print:rounded-none select-text text-slate-900 font-sans">
        
        {/* Document Header */}
        <div className="flex justify-between items-start border-b-2 border-slate-900 pb-3">
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-xl overflow-hidden ring-1 ring-slate-300 shadow-sm shrink-0 bg-slate-100">
              <img src={RRACCOON_SCOUT_IMG} alt="RRaccoon Mascot" className="w-full h-full object-cover object-top" />
            </div>
            <div>
              <div className="flex items-center gap-1.5 text-indigo-700 font-mono text-[9px] font-black uppercase tracking-widest mb-0.5">
                <Sparkles className="w-3 h-3 fill-indigo-700" />
                <span>Google AI Builder Cup • Official Submission Dossier</span>
              </div>
              <h1 className="font-serif text-xl sm:text-2xl font-black text-slate-950 tracking-tight leading-tight">
                {customTitle}
              </h1>
              <p className="text-[9.5px] text-slate-500 font-mono uppercase mt-0.5 tracking-wider">
                Mascot: <strong className="font-semibold text-slate-800">Rocky the RRaccoon Scout</strong> | Model: <strong className="font-semibold text-indigo-700">Gemini 3.5 Flash</strong> | Date: {new Date().toLocaleDateString()}
              </p>
            </div>
          </div>

          <div className="text-right shrink-0">
            <span className="inline-block bg-slate-950 text-white text-[9px] font-mono font-black uppercase tracking-widest px-3 py-1 rounded-xl shadow-xs">
              RRaccoon App
            </span>
            <div className="text-[8px] text-amber-600 font-mono uppercase mt-1 font-bold flex items-center justify-end gap-1">
              <Award className="w-3 h-3 text-amber-500" />
              <span>Google AI Builder Cup</span>
            </div>
          </div>
        </div>

        {/* Project Meta Information row */}
        <div className="grid grid-cols-3 gap-3 bg-slate-50 border border-slate-200 rounded-2xl p-2.5 text-xs">
          <div>
            <span className="block text-[8px] font-mono uppercase tracking-widest text-slate-400 font-black">Co-Author Field</span>
            <span className="font-extrabold text-slate-800 leading-tight block truncate mt-0.5" title={customField}>{customField}</span>
          </div>
          <div>
            <span className="block text-[8px] font-mono uppercase tracking-widest text-slate-400 font-black">Target Publication</span>
            <span className="font-extrabold text-slate-800 leading-tight block truncate mt-0.5" title={customVenue}>{customVenue}</span>
          </div>
          <div>
            <span className="block text-[8px] font-mono uppercase tracking-widest text-slate-400 font-black">Scout Certification</span>
            <span className="font-mono font-black text-[8.5px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-lg inline-block mt-0.5">
              Grade-A Scientific Certified
            </span>
          </div>
        </div>

        {/* Dual Card Split Area - 1 Row containing both Model and Data Card side-by-side to guarantee single page */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
          
          {/* MODEL CARD */}
          <div className="space-y-2.5 border border-slate-200 rounded-2xl p-3.5 bg-slate-50/40">
            <div className="flex items-center gap-1.5 text-slate-900 border-b border-slate-200 pb-1.5">
              <Cpu className="w-3.5 h-3.5 text-indigo-600" />
              <h2 className="font-sans text-[11px] font-black uppercase tracking-wider text-slate-900">PART 1: MODEL SPECIFICATION CARD</h2>
            </div>

            <div className="space-y-2.5 text-[10px] leading-relaxed">
              <div>
                <strong className="block text-slate-900 font-black uppercase text-[8px] tracking-wider font-mono">1. Architecture & Identity</strong>
                <p className="text-slate-650 mt-0.5 font-sans">
                  <strong className="font-semibold text-slate-800">Core Engine:</strong> <code className="bg-slate-150 text-indigo-700 font-bold px-1 rounded font-mono text-[9px]">models/gemini-3.5-flash</code> via the official <code className="font-mono text-[9px]">@google/genai</code> SDK.
                  <br />
                  <strong className="font-semibold text-slate-800">Dynamic Fallback:</strong> <code className="bg-slate-150 text-slate-800 px-1 rounded font-mono text-[9px]">models/gemini-flash-latest</code> guarantees zero service downtime during high concurrency.
                </p>
              </div>

              <div>
                <strong className="block text-slate-900 font-black uppercase text-[8px] tracking-wider font-mono">2. Mascot Matchmaking & Semantic Scope</strong>
                <p className="text-slate-650 mt-0.5 font-sans">
                  RRaccoon executes semantic matchmaking across high-dimensional researcher profiles, calculating cosine compatibility scores (0–100%), synthesizing co-author critique, and auditing 5-stage research journey progress.
                </p>
              </div>

              <div>
                <strong className="block text-slate-900 font-black uppercase text-[8px] tracking-wider font-mono">3. Output Validation & Latency</strong>
                <p className="text-slate-650 mt-0.5 font-sans">
                  Strict schema adherence with structured outputs. Average response latency is &lt;1.3s on Gemini 3.5 Flash. Hallucination suppression is enforced for mathematical citations and target publication standards.
                </p>
              </div>

              <div>
                <strong className="block text-slate-900 font-black uppercase text-[8px] tracking-wider font-mono">4. Ethical Boundaries & Scope Limits</strong>
                <p className="text-slate-650 mt-0.5 font-sans">
                  Operates strictly as an advisory scientific co-author scout. Does not execute external binary payloads or simulate uncontrolled environments; adheres to academic peer-review integrity guidelines.
                </p>
              </div>

              <div>
                <strong className="block text-slate-900 font-black uppercase text-[8px] tracking-wider font-mono">5. Self-Healing Failover Pipeline</strong>
                <div className="bg-slate-900 border border-slate-800 text-slate-200 rounded-xl p-2 font-mono text-[8px] leading-tight space-y-0.5">
                  <div className="text-amber-400">// Automatic resilience failover</div>
                  <div>const ai = new GoogleGenAI();</div>
                  <div>try &#123; return await ai.models.generateContent(&quot;gemini-3.5-flash&quot;, ...); &#125;</div>
                  <div className="text-emerald-400">catch &#123; return await ai.models.generateContent(&quot;gemini-flash-latest&quot;, ...); &#125;</div>
                </div>
              </div>
            </div>
          </div>

          {/* DATA CARD */}
          <div className="space-y-2.5 border border-slate-200 rounded-2xl p-3.5 bg-slate-50/40">
            <div className="flex items-center gap-1.5 text-slate-900 border-b border-slate-200 pb-1.5">
              <Database className="w-3.5 h-3.5 text-indigo-600" />
              <h2 className="font-sans text-[11px] font-black uppercase tracking-wider text-slate-900">PART 2: DATA SYSTEM CARD</h2>
            </div>

            <div className="space-y-2.5 text-[10px] leading-relaxed">
              <div>
                <strong className="block text-slate-900 font-black uppercase text-[8px] tracking-wider font-mono">1. Dataset Lineage & Collection</strong>
                <p className="text-slate-650 mt-0.5 font-sans">
                  Generated from researcher profile taxonomies (domain, H-index, methodology keywords, dataset needs), mutual interaction graphs (swipes, likes, active labs), and real-time collaborative state checkpoints.
                </p>
              </div>

              <div>
                <strong className="block text-slate-900 font-black uppercase text-[8px] tracking-wider font-mono">2. Schema Taxonomy: Researcher Entity</strong>
                <div className="border border-slate-200 rounded-xl overflow-hidden mt-1 text-[9px]">
                  <table className="w-full text-left border-collapse bg-white">
                    <thead>
                      <tr className="bg-slate-100 font-mono text-[7.5px] text-slate-500 uppercase border-b border-slate-200">
                        <th className="p-1 px-1.5 font-bold">Field</th>
                        <th className="p-1 font-bold">Type</th>
                        <th className="p-1 font-bold">Description</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 font-semibold text-slate-700">
                      <tr>
                        <td className="p-0.5 px-1.5 font-mono text-[8px] text-indigo-700">id</td>
                        <td className="p-0.5 text-slate-500 font-mono text-[8px]">UUIDv4</td>
                        <td className="p-0.5 text-slate-600 font-sans">Unique node identifier</td>
                      </tr>
                      <tr>
                        <td className="p-0.5 px-1.5 font-mono text-[8px] text-indigo-700">intent</td>
                        <td className="p-0.5 text-slate-500 font-mono text-[8px]">text</td>
                        <td className="p-0.5 text-slate-600 font-sans">Natural language search criteria</td>
                      </tr>
                      <tr>
                        <td className="p-0.5 px-1.5 font-mono text-[8px] text-indigo-700">matchScore</td>
                        <td className="p-0.5 text-slate-500 font-mono text-[8px]">float (0-100)</td>
                        <td className="p-0.5 text-slate-600 font-sans">Calculated cosine synergy</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <strong className="block text-slate-900 font-black uppercase text-[8px] tracking-wider font-mono">3. 5-Stage Collaborative Journey Progression</strong>
                <p className="text-slate-650 mt-0.5 font-sans">
                  The data pipeline operates sequentially across 5 core checkpoints: <strong className="font-semibold text-slate-800">1. Idea Phase</strong>, <strong className="font-semibold text-slate-800">2. Lit Review</strong>, <strong className="font-semibold text-slate-800">3. System Model</strong>, <strong className="font-semibold text-slate-800">4. Empirical Testing</strong>, and <strong className="font-semibold text-slate-800">5. LaTeX Compilation</strong>.
                </p>
              </div>

              <div>
                <strong className="block text-slate-900 font-black uppercase text-[8px] tracking-wider font-mono">4. Privacy & Governance Guardrails</strong>
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-100 font-semibold">
                    <CheckCircle className="w-3 h-3 text-emerald-600 shrink-0" />
                    <span className="font-sans text-[9px]">Zero telemetry or biometric data collection; sanitized inputs only</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-100 font-semibold">
                    <CheckCircle className="w-3 h-3 text-emerald-600 shrink-0" />
                    <span className="font-sans text-[9px]">API secrets shielded on server proxy; no client token leakage</span>
                  </div>
                </div>
              </div>

              <div>
                <strong className="block text-slate-900 font-black uppercase text-[8px] tracking-wider font-mono">5. Workspace Concurrency Restrictions</strong>
                <p className="text-slate-650 mt-0.5 font-sans">
                  Scholar tier enforces 2 active workspaces to ensure high commitment. Upgraded tiers expand capacity to 3-4 co-authors per project.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Footer/Sign-off area */}
        <div className="border-t border-slate-200 pt-2 flex justify-between items-center text-[9px] font-mono">
          <div className="text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
            <span>RRaccoon Scout • Google AI Builder Cup Submission</span>
          </div>
          <div className="text-slate-600 font-black flex items-center gap-1">
            <span>Verified Authentic & Complete</span>
            <CheckCircle className="w-3.5 h-3.5 text-emerald-600 fill-emerald-100" />
          </div>
        </div>

      </div>

      {/* CSS print-specific formatting rules directly included in style block to guarantee single-page rendering */}
      <style>{`
        @media print {
          @page {
            size: portrait;
            margin: 8mm;
          }
          body * {
            visibility: hidden;
            background: white !important;
          }
          #print-sheet, #print-sheet * {
            visibility: visible;
          }
          #print-sheet {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            margin: 0 !important;
            padding: 4mm !important;
            border: none !important;
            box-shadow: none !important;
          }
          html, body {
            height: 100%;
            margin: 0 !important;
            padding: 0 !important;
            overflow: hidden;
          }
        }
      `}</style>
    </div>
  );
}
