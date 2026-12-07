import React, { useState, useMemo } from 'react';
import {
  Search,
  Copy,
  Check,
  RotateCcw,
  Plus,
  Languages,
  ClipboardList,
  Activity,
  ChevronRight,
  Trash2,
  X,
  Stethoscope,
  CheckCircle2,
  AlertCircle,
  Layers,
} from 'lucide-react';
import { DEFAULT_SCALES } from './scalesData';

const COLOR_MAP = {
  emerald: {
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    card: 'bg-emerald-50/80 border-emerald-200 text-emerald-900',
  },
  yellow: {
    badge: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    card: 'bg-yellow-50/80 border-yellow-200 text-yellow-900',
  },
  amber: {
    badge: 'bg-amber-100 text-amber-800 border-amber-300',
    card: 'bg-amber-50/80 border-amber-200 text-amber-900',
  },
  orange: {
    badge: 'bg-orange-100 text-orange-800 border-orange-300',
    card: 'bg-orange-50/80 border-orange-200 text-orange-900',
  },
  red: {
    badge: 'bg-red-100 text-red-800 border-red-300',
    card: 'bg-red-50/80 border-red-200 text-red-900',
  },
};

export default function App() {
  const [scales, setScales] = useState(() => {
    try {
      const saved = localStorage.getItem('psychscale_custom_scales_v2');
      return saved ? [...DEFAULT_SCALES, ...JSON.parse(saved)] : DEFAULT_SCALES;
    } catch {
      return DEFAULT_SCALES;
    }
  });

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeScaleId, setActiveScaleId] = useState('phq9');
  const [showGujarati, setShowGujarati] = useState(true);

  // Patient metadata for EMR note
  const [patientId, setPatientId] = useState('');
  const [patientAgeSex, setPatientAgeSex] = useState('');

  // Answers state: { [scaleId]: { [itemIndex]: optionIndex } }
  const [answers, setAnswers] = useState({});
  const [copied, setCopied] = useState(false);

  // Custom Scale Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [newScale, setNewScale] = useState({
    code: '',
    name: '',
    guName: '',
    category: 'Mood & Depression',
    instruction: 'Rate each item based on clinical assessment:',
    guInstruction: 'ક્લિનિકલ તપાસ મુજબ રેટિંગ આપો:',
    items: [{ q: '', gu: '' }],
    optionTemplate: '0-3',
  });

  const activeScale = useMemo(
    () => scales.find((s) => s.id === activeScaleId) || scales[0],
    [scales, activeScaleId]
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(scales.map((s) => s.category)));
    return ['All', ...unique];
  }, [scales]);

  const filteredScales = useMemo(() => {
    return scales.filter((scale) => {
      const matchesCat = selectedCategory === 'All' || scale.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        scale.code.toLowerCase().includes(q) ||
        scale.name.toLowerCase().includes(q) ||
        scale.guName.toLowerCase().includes(q) ||
        scale.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [scales, selectedCategory, searchQuery]);

  const currentAnswers = answers[activeScale.id] || {};

  // Calculate total score, subscales, positive findings, and interpretation
  const assessmentSummary = useMemo(() => {
    let totalScore = 0;
    let answeredCount = 0;
    const positiveFindings = [];

    activeScale.items.forEach((item, idx) => {
      const selectedOptIdx = currentAnswers[idx];
      if (selectedOptIdx !== undefined) {
        answeredCount += 1;
        const opt = item.options[selectedOptIdx];
        const minOptScore = item.options[0]?.score ?? 0;

        // Exclude investigational items (e.g., Y-BOCS 11-12) from primary total
        if (!item.excludeFromTotal) {
          totalScore += opt.score;
        }

        // For MMSE/HMSE/MoCA/ACE-III (higher = better), flag items where score < max option score
        const isReverseCognition = ['mmse', 'hmse', 'moca', 'ace3'].includes(activeScale.id);
        const maxOptScore = item.options[item.options.length - 1]?.score ?? 0;

        const isPositive = isReverseCognition
          ? opt.score < maxOptScore
          : opt.score > minOptScore;

        if (isPositive) {
          positiveFindings.push({
            number: idx + 1,
            question: item.q,
            guQuestion: item.gu,
            optionLetter: String.fromCharCode(65 + selectedOptIdx),
            optionLabel: opt.label,
            guOptionLabel: opt.gu,
            score: opt.score,
            maxItemScore: maxOptScore,
            isReverseCognition,
          });
        }
      }
    });

    // Cap MoCA at 30 if education +1 pushes it to 31
    if (activeScale.id === 'moca' && totalScore > 30) {
      totalScore = 30;
    }

    // Calculate subscales if configured (PANSS P/N/G, Y-BOCS Obs/Comp, BFCRS Screen, Vanderbilt, etc.)
    const subscales = (activeScale.subscaleConfig || []).map((sub) => {
      let subScore = 0;
      let countGe2 = 0;
      for (let i = sub.start; i <= sub.end; i++) {
        const selIdx = currentAnswers[i];
        if (selIdx !== undefined && activeScale.items[i]) {
          const val = activeScale.items[i].options[selIdx].score;
          subScore += val;
          if (val >= 2) countGe2 += 1;
        }
      }
      return {
        ...sub,
        score: subScore,
        countGe2,
      };
    });

    const interpretation =
      activeScale.interpretations.find(
        (interp) => totalScore >= interp.min && totalScore <= interp.max
      ) || activeScale.interpretations[0];

    return {
      totalScore,
      answeredCount,
      totalItems: activeScale.items.length,
      positiveFindings,
      subscales,
      interpretation,
    };
  }, [activeScale, currentAnswers]);

  const handleSelectOption = (itemIndex, optionIndex) => {
    setAnswers((prev) => ({
      ...prev,
      [activeScale.id]: {
        ...(prev[activeScale.id] || {}),
        [itemIndex]: optionIndex,
      },
    }));
  };

  const handleReset = () => {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[activeScale.id];
      return next;
    });
  };

  // Generate clean EMR Note
  const emrText = useMemo(() => {
    const dateStr = new Date().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

    const isReverseCognition = ['mmse', 'hmse', 'moca', 'ace3'].includes(activeScale.id);

    const lines = [
      `PSYCHIATRIC RATING SCALE ASSESSMENT (${dateStr})`,
      patientId || patientAgeSex
        ? `Patient: ${patientId || 'N/A'}${patientAgeSex ? ` | Age/Sex: ${patientAgeSex}` : ''}`
        : null,
      `Scale: ${activeScale.code} - ${activeScale.name}`,
      `Total Score: ${assessmentSummary.totalScore} / ${activeScale.maxScore} (${assessmentSummary.answeredCount}/${assessmentSummary.totalItems} items rated)`,
    ].filter((line) => line !== null);

    if (assessmentSummary.subscales.length > 0) {
      const subStr = assessmentSummary.subscales
        .map((s) =>
          s.countGe2
            ? `${s.label}: ${s.score}/${s.max} (${s.countGe2} symptoms ≥2)`
            : `${s.label}: ${s.score}/${s.max}`
        )
        .join(' | ');
      lines.push(`Subscales: ${subStr}`);
    }

    lines.push(
      `Interpretation: ${assessmentSummary.interpretation?.level || 'N/A'}`,
      ``,
      isReverseCognition
        ? `Deficit / Impaired Cognitive Domains:`
        : `Positive / Endorsed Clinical Findings:`
    );

    if (assessmentSummary.positiveFindings.length === 0) {
      lines.push(
        isReverseCognition
          ? `- No cognitive deficits noted on rated items.`
          : `- No positive clinical symptoms endorsed (All rated items at baseline).`
      );
    } else {
      assessmentSummary.positiveFindings.forEach((pf) => {
        lines.push(
          `${pf.number}. ${pf.question} -> [${pf.optionLetter}] ${pf.optionLabel} (Score: ${pf.score})`
        );
      });
    }

    if (assessmentSummary.interpretation?.advice) {
      lines.push(``, `Clinical Note: ${assessmentSummary.interpretation.advice}`);
    }

    return lines.join('\n');
  }, [activeScale, assessmentSummary, patientId, patientAgeSex]);

  const handleCopyEMR = async () => {
    try {
      await navigator.clipboard.writeText(emrText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      alert('Copy failed. Please select and copy from the EMR box manually.');
    }
  };

  // Save Custom Scale
  const handleSaveCustomScale = (e) => {
    e.preventDefault();
    if (!newScale.code.trim() || !newScale.name.trim()) return;

    const validItems = newScale.items.filter((i) => i.q.trim() !== '');
    if (validItems.length === 0) return;

    const getOptions = (tpl) => {
      if (tpl === '0-4') {
        return [
          { label: 'Absent', gu: 'ગેરહાજર', score: 0 },
          { label: 'Mild', gu: 'હળવું', score: 1 },
          { label: 'Moderate', gu: 'મધ્યમ', score: 2 },
          { label: 'Severe', gu: 'ગંભીર', score: 3 },
          { label: 'Extreme', gu: 'અતિશય ગંભીર', score: 4 },
        ];
      }
      if (tpl === '1-7') {
        return [
          { label: 'Not present', gu: 'ગેરહાજર', score: 1 },
          { label: 'Very mild', gu: 'ખૂબ હળવું', score: 2 },
          { label: 'Mild', gu: 'હળવું', score: 3 },
          { label: 'Moderate', gu: 'મધ્યમ', score: 4 },
          { label: 'Moderately severe', gu: 'મધ્યમ-ગંભીર', score: 5 },
          { label: 'Severe', gu: 'ગંભીર', score: 6 },
          { label: 'Extremely severe', gu: 'અતિશય ગંભીર', score: 7 },
        ];
      }
      return [
        { label: 'Not at all', gu: 'ક્યારેય નહીં', score: 0 },
        { label: 'Several days / Mild', gu: 'ઘણા દિવસો / હળવું', score: 1 },
        { label: 'More than half / Moderate', gu: 'મધ્યમ', score: 2 },
        { label: 'Nearly every day / Severe', gu: 'લગભગ દરરોજ / ગંભીર', score: 3 },
      ];
    };

    const options = getOptions(newScale.optionTemplate);
    const maxPerItem = options[options.length - 1].score;
    const minPerItem = options[0].score;
    const totalMax = validItems.length * maxPerItem;
    const totalMin = validItems.length * minPerItem;
    const span = totalMax - totalMin;

    const created = {
      id: `custom_${Date.now()}`,
      isCustom: true,
      code: newScale.code.trim().toUpperCase(),
      name: newScale.name.trim(),
      guName: newScale.guName.trim() || 'કસ્ટમ સ્કેલ',
      category: newScale.category,
      guCategory: newScale.category,
      maxScore: totalMax,
      instruction: newScale.instruction,
      guInstruction: newScale.guInstruction,
      items: validItems.map((it) => ({
        q: it.q.trim(),
        gu: it.gu.trim() || 'ગુજરાતી અર્થ ઉમેરેલ નથી',
        options,
      })),
      interpretations: [
        { min: totalMin, max: Math.floor(totalMin + span * 0.25), level: 'Minimal / Normal', gu: 'સામાન્ય / નહિવત', color: 'emerald', advice: 'Routine clinical follow-up.' },
        { min: Math.floor(totalMin + span * 0.25) + 1, max: Math.floor(totalMin + span * 0.5), level: 'Mild Severity', gu: 'હળવી તીવ્રતા', color: 'yellow', advice: 'Psychoeducation and outpatient monitoring.' },
        { min: Math.floor(totalMin + span * 0.5) + 1, max: Math.floor(totalMin + span * 0.75), level: 'Moderate Severity', gu: 'મધ્યમ તીવ્રતા', color: 'amber', advice: 'Consider pharmacotherapy / structured intervention.' },
        { min: Math.floor(totalMin + span * 0.75) + 1, max: totalMax, level: 'Severe', gu: 'ગંભીર તીવ્રતા', color: 'red', advice: 'Intensive clinical management recommended.' },
      ],
    };

    const existingCustom = scales.filter((s) => s.isCustom);
    const updatedCustom = [...existingCustom, created];
    localStorage.setItem('psychscale_custom_scales_v2', JSON.stringify(updatedCustom));

    setScales([...DEFAULT_SCALES, ...updatedCustom]);
    setActiveScaleId(created.id);
    setShowAddModal(false);
    setNewScale({
      code: '',
      name: '',
      guName: '',
      category: 'Mood & Depression',
      instruction: 'Rate each item based on clinical assessment:',
      guInstruction: 'ક્લિનિકલ તપાસ મુજબ રેટિંગ આપો:',
      items: [{ q: '', gu: '' }],
      optionTemplate: '0-3',
    });
  };

  const handleDeleteCustomScale = (id, e) => {
    e.stopPropagation();
    const updatedCustom = scales.filter((s) => s.isCustom && s.id !== id);
    localStorage.setItem('psychscale_custom_scales_v2', JSON.stringify(updatedCustom));
    setScales([...DEFAULT_SCALES, ...updatedCustom]);
    if (activeScaleId === id) {
      setActiveScaleId('phq9');
    }
  };

  const interpColors =
    COLOR_MAP[assessmentSummary.interpretation?.color || 'emerald'] || COLOR_MAP.emerald;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* ====================================================================
          TOP CLINICAL HEADER
      ==================================================================== */}
      <header className="bg-teal-900 text-white shadow-md sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="bg-teal-700 p-2 rounded-lg">
              <Stethoscope className="w-6 h-6 text-teal-200" />
            </div>
            <div>
              <h1 className="font-bold text-lg leading-tight tracking-tight">
                PsychScale <span className="text-teal-300 font-normal">OPD/Ward</span>
              </h1>
              <p className="text-xs text-teal-200">
                14 Clinical Psychiatry Scales • English + (ગુજરાતી) • One-Click EMR
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowGujarati(!showGujarati)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                showGujarati
                  ? 'bg-teal-700 border-teal-500 text-white'
                  : 'bg-teal-950/60 border-teal-700 text-teal-300'
              }`}
              title="Toggle Gujarati Translations"
            >
              <Languages className="w-4 h-4" />
              <span>ગુજરાતી: {showGujarati ? 'ON' : 'OFF'}</span>
            </button>

            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 transition shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Add Custom Scale</span>
            </button>
          </div>
        </div>
      </header>

      {/* ====================================================================
          MAIN WORKSPACE: SIDEBAR + ACTIVE ASSESSMENT
      ==================================================================== */}
      <div className="max-w-7xl w-full mx-auto px-4 py-5 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT SIDEBAR: CATEGORIES & SCALES */}
        <aside className="lg:col-span-4 xl:col-span-3 space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-3.5 space-y-3 lg:sticky lg:top-[76px]">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search (HAM-D, PANSS, BFCRS, ચિંતા...)"
                className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition ${
                    selectedCategory === cat
                      ? 'bg-teal-700 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Scale List */}
            <div className="space-y-1.5 max-h-[62vh] overflow-y-auto pr-1">
              {filteredScales.map((scale) => {
                const isActive = scale.id === activeScale.id;
                const answeredInScale = Object.keys(answers[scale.id] || {}).length;
                return (
                  <div
                    key={scale.id}
                    onClick={() => setActiveScaleId(scale.id)}
                    className={`w-full text-left p-2.5 rounded-lg border cursor-pointer transition flex items-center justify-between gap-2 ${
                      isActive
                        ? 'bg-teal-50 border-teal-600 shadow-xs'
                        : 'bg-white border-slate-100 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-xs font-bold px-1.5 py-0.5 rounded ${
                            isActive
                              ? 'bg-teal-700 text-white'
                              : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          {scale.code}
                        </span>
                        <span className="text-[11px] text-slate-500 truncate">
                          {scale.category}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-slate-800 truncate mt-1">
                        {scale.name}
                      </p>
                      {showGujarati && (
                        <p className="text-xs text-teal-800 truncate">({scale.guName})</p>
                      )}
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      {answeredInScale > 0 && (
                        <span className="text-[11px] font-semibold bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded-full">
                          {answeredInScale}/{scale.items.length}
                        </span>
                      )}
                      {scale.isCustom && (
                        <button
                          onClick={(e) => handleDeleteCustomScale(scale.id, e)}
                          className="p-1 text-slate-400 hover:text-red-600 rounded"
                          title="Delete Custom Scale"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <ChevronRight
                        className={`w-4 h-4 ${
                          isActive ? 'text-teal-700' : 'text-slate-300'
                        }`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </aside>

        {/* RIGHT MAIN WORKSPACE */}
        <main className="lg:col-span-8 xl:col-span-9 space-y-5">
          {/* Patient Quick Info Bar */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3 flex-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
                <ClipboardList className="w-4 h-4 text-teal-700" />
                <span>EMR Patient Info:</span>
              </div>
              <input
                type="text"
                value={patientId}
                onChange={(e) => setPatientId(e.target.value)}
                placeholder="Patient Name / UHID"
                className="px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 w-44"
              />
              <input
                type="text"
                value={patientAgeSex}
                onChange={(e) => setPatientAgeSex(e.target.value)}
                placeholder="Age / Sex (e.g. 32/M)"
                className="px-2.5 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-600 w-36"
              />
            </div>

            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-red-700 bg-slate-100 hover:bg-red-50 rounded-lg transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear Marks (રીસેટ)</span>
            </button>
          </div>

          {/* Sticky Live Score & Subscale Banner */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 sticky top-[62px] z-20 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 text-xs font-bold bg-teal-800 text-white rounded">
                    {activeScale.code}
                  </span>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900">
                    {activeScale.name}
                  </h2>
                </div>
                {showGujarati && (
                  <p className="text-sm font-medium text-teal-800 mt-0.5">
                    ({activeScale.guName})
                  </p>
                )}
              </div>

              <div className="flex items-center gap-3 bg-slate-50 px-3.5 py-2 rounded-xl border border-slate-200">
                <div className="text-right">
                  <div className="text-[11px] uppercase tracking-wider font-semibold text-slate-500">
                    Score ({assessmentSummary.answeredCount}/{assessmentSummary.totalItems})
                  </div>
                  <div className="text-2xl font-extrabold text-teal-900 leading-none mt-0.5">
                    {assessmentSummary.totalScore}{' '}
                    <span className="text-sm font-normal text-slate-400">
                      / {activeScale.maxScore}
                    </span>
                  </div>
                </div>

                {assessmentSummary.interpretation && (
                  <div
                    className={`px-3 py-1.5 rounded-lg border text-xs font-bold ${interpColors.badge}`}
                  >
                    <div>{assessmentSummary.interpretation.level}</div>
                    {showGujarati && (
                      <div className="font-medium opacity-90">
                        ({assessmentSummary.interpretation.gu})
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Automatic Subscales Bar (PANSS P/N/G, Y-BOCS Obs/Comp, BFCRS, Vanderbilt) */}
            {assessmentSummary.subscales.length > 0 && (
              <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-2">
                {assessmentSummary.subscales.map((sub, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-1.5 bg-teal-50 border border-teal-200 px-2.5 py-1 rounded-lg text-xs"
                  >
                    <Layers className="w-3.5 h-3.5 text-teal-700" />
                    <span className="font-semibold text-teal-950">{sub.label}:</span>
                    <span className="font-bold text-teal-800">
                      {sub.score}/{sub.max}
                    </span>
                    {sub.countGe2 > 0 && (
                      <span className="bg-amber-200 text-amber-900 px-1.5 py-0.2 rounded font-bold text-[11px]">
                        {sub.countGe2} ≥2
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Clinical Instructions Box */}
          <div className="bg-teal-50/70 border border-teal-200 rounded-xl px-4 py-3 text-sm text-teal-950">
            <p className="font-medium">{activeScale.instruction}</p>
            {showGujarati && (
              <p className="text-teal-800 text-xs mt-0.5">({activeScale.guInstruction})</p>
            )}
          </div>

          {/* Questions List */}
          <div className="space-y-3.5">
            {activeScale.items.map((item, itemIdx) => {
              const selectedOptIdx = currentAnswers[itemIdx];
              const isAnswered = selectedOptIdx !== undefined;
              const manyOptions = item.options.length > 5;

              return (
                <div
                  key={itemIdx}
                  className={`bg-white rounded-xl border p-4 transition ${
                    isAnswered ? 'border-teal-300 shadow-xs' : 'border-slate-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div>
                      <span className="inline-block text-xs font-bold text-teal-800 bg-teal-100 px-2 py-0.5 rounded mr-2">
                        Q{itemIdx + 1}
                      </span>
                      <span className="font-semibold text-slate-900 text-sm sm:text-base">
                        {item.q}
                      </span>
                      {showGujarati && (
                        <p className="text-sm text-teal-800 font-medium mt-1 pl-1">
                          ({item.gu})
                        </p>
                      )}
                    </div>

                    {isAnswered && (
                      <span className="text-xs font-bold text-teal-700 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded shrink-0">
                        {item.options[selectedOptIdx].score} pt
                      </span>
                    )}
                  </div>

                  {/* Tick-Mark Options */}
                  <div
                    className={`grid gap-2 ${
                      manyOptions
                        ? 'grid-cols-2 sm:grid-cols-4 lg:grid-cols-6'
                        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
                    }`}
                  >
                    {item.options.map((opt, optIdx) => {
                      const isSelected = selectedOptIdx === optIdx;
                      const letter = String.fromCharCode(65 + optIdx);

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() => handleSelectOption(itemIdx, optIdx)}
                          className={`text-left p-2.5 rounded-lg border transition flex items-start gap-2 ${
                            isSelected
                              ? 'bg-teal-700 border-teal-800 text-white shadow-xs'
                              : 'bg-slate-50/80 hover:bg-teal-50/60 border-slate-200 text-slate-800'
                          }`}
                        >
                          <span
                            className={`w-5 h-5 rounded flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                              isSelected
                                ? 'bg-white text-teal-800'
                                : 'bg-white border border-slate-300 text-slate-600'
                            }`}
                          >
                            {isSelected ? '✓' : letter}
                          </span>

                          <div className="min-w-0 flex-1">
                            <div className="text-xs sm:text-sm font-semibold leading-snug">
                              {opt.label}{' '}
                              <span
                                className={`text-[11px] font-normal ${
                                  isSelected ? 'text-teal-200' : 'text-slate-400'
                                }`}
                              >
                                [{opt.score}]
                              </span>
                            </div>
                            {showGujarati && opt.gu && (
                              <div
                                className={`text-xs mt-0.5 leading-snug ${
                                  isSelected ? 'text-teal-100' : 'text-teal-800'
                                }`}
                              >
                                ({opt.gu})
                              </div>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* ==================================================================
              FINAL SUMMARY, INTERPRETATION, POSITIVE ITEMS & EMR COPY
          ================================================================== */}
          <section className="bg-white rounded-2xl border-2 border-teal-700/30 shadow-md overflow-hidden">
            <div className="bg-teal-900 text-white px-5 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-teal-300" />
                <h3 className="font-bold text-base">
                  Final Score, Interpretation & Positive Findings (EMR Summary)
                </h3>
              </div>
              <span className="text-xs bg-teal-800 px-2.5 py-1 rounded-full text-teal-200">
                {assessmentSummary.answeredCount} / {assessmentSummary.totalItems} Rated
              </span>
            </div>

            <div className="p-5 space-y-5">
              {/* 1. Interpretation Card */}
              {assessmentSummary.interpretation && (
                <div className={`p-4 rounded-xl border ${interpColors.card}`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider opacity-75">
                        Severity Interpretation (તારણ)
                      </span>
                      <h4 className="text-lg font-extrabold mt-0.5">
                        {assessmentSummary.interpretation.level}{' '}
                        {showGujarati && (
                          <span className="font-semibold">
                            ({assessmentSummary.interpretation.gu})
                          </span>
                        )}
                      </h4>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-semibold opacity-75">Final Score</span>
                      <div className="text-2xl font-black">
                        {assessmentSummary.totalScore} / {activeScale.maxScore}
                      </div>
                    </div>
                  </div>
                  <p className="text-sm mt-2 pt-2 border-t border-current/15 font-medium">
                    Clinical Guidance: {assessmentSummary.interpretation.advice}
                  </p>
                </div>
              )}

              {/* 2. Positive Marked Findings */}
              <div>
                <h4 className="text-sm font-bold text-slate-800 flex items-center gap-1.5 mb-2.5">
                  <CheckCircle2 className="w-4 h-4 text-teal-700" />
                  <span>
                    Positive Marked Items (જે પોઈન્ટ પોઝિટિવ આવ્યા છે તે નીચે મુજબ છે):
                  </span>
                </h4>

                {assessmentSummary.positiveFindings.length === 0 ? (
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-sm text-slate-500 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>No positive items marked yet (all rated items are at baseline).</span>
                  </div>
                ) : (
                  <div className="bg-slate-50 border border-slate-200 rounded-xl divide-y divide-slate-200">
                    {assessmentSummary.positiveFindings.map((pf) => (
                      <div
                        key={pf.number}
                        className="p-3 flex flex-wrap items-center justify-between gap-2 text-sm"
                      >
                        <div>
                          <span className="font-bold text-teal-800 mr-1.5">
                            {pf.number}.
                          </span>
                          <span className="font-medium text-slate-900">{pf.question}</span>
                          {showGujarati && (
                            <span className="text-xs text-teal-800 ml-1.5">
                              ({pf.guQuestion})
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-1.5 bg-teal-100 text-teal-900 px-2.5 py-1 rounded-lg text-xs font-bold">
                          <span>[{pf.optionLetter}]</span>
                          <span>{pf.optionLabel}</span>
                          {showGujarati && <span>({pf.guOptionLabel})</span>}
                          <span className="ml-1 bg-teal-800 text-white px-1.5 py-0.5 rounded">
                            {pf.score} pt
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* 3. One-Click EMR Copy Box */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Hospital EMR Ready Note (કોપી કરીને EMR માં પેસ્ટ કરો)
                  </label>
                  <button
                    onClick={handleCopyEMR}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold text-white shadow-sm transition ${
                      copied ? 'bg-emerald-600' : 'bg-teal-700 hover:bg-teal-800'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Copied to Clipboard! (કોપી થઈ ગયું)</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy for EMR (EMR માટે કોપી કરો)</span>
                      </>
                    )}
                  </button>
                </div>

                <textarea
                  readOnly
                  value={emrText}
                  rows={Math.min(16, Math.max(8, assessmentSummary.positiveFindings.length + 8))}
                  className="w-full font-mono text-xs bg-slate-900 text-emerald-300 p-3.5 rounded-xl border border-slate-700 focus:outline-none"
                />
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* ====================================================================
          ADD CUSTOM SCALE MODAL
      ==================================================================== */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="px-5 py-4 bg-teal-900 text-white flex items-center justify-between">
              <h3 className="font-bold text-base">
                Add New Psychiatry Scale (નવો સ્કેલ ઉમેરો)
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1 hover:bg-teal-800 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form
              onSubmit={handleSaveCustomScale}
              className="p-5 overflow-y-auto space-y-4 text-sm"
            >
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Short Code *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. EPDS / MADRS"
                    value={newScale.code}
                    onChange={(e) => setNewScale({ ...newScale, code: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Full Scale Name (English) *
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Edinburgh Postnatal Depression Scale"
                    value={newScale.name}
                    onChange={(e) => setNewScale({ ...newScale, name: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Gujarati Name (ગુજરાતી નામ)
                  </label>
                  <input
                    type="text"
                    placeholder="દા.ત. પ્રસૂતિ પછીની ઉદાસીનતા સ્કેલ"
                    value={newScale.guName}
                    onChange={(e) => setNewScale({ ...newScale, guName: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Category
                  </label>
                  <select
                    value={newScale.category}
                    onChange={(e) =>
                      setNewScale({ ...newScale, category: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                  >
                    <option value="Mood & Depression">Mood & Depression</option>
                    <option value="Anxiety & OCD">Anxiety & OCD</option>
                    <option value="Psychosis">Psychosis</option>
                    <option value="Catatonia & EPS">Catatonia & EPS</option>
                    <option value="Substance Use">Substance Use</option>
                    <option value="Cognition & Dementia">Cognition & Dementia</option>
                    <option value="Child & Adolescent">Child & Adolescent</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Scoring Option Format
                </label>
                <select
                  value={newScale.optionTemplate}
                  onChange={(e) =>
                    setNewScale({ ...newScale, optionTemplate: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white"
                >
                  <option value="0-3">0 to 3 (4 Options: Not at all {'->'} Nearly every day)</option>
                  <option value="0-4">0 to 4 (5 Options: Absent {'->'} Extreme)</option>
                  <option value="1-7">1 to 7 (7 Options: Not present {'->'} Extremely severe)</option>
                </select>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-700">
                    Questions / Items (English + Gujarati)
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setNewScale({
                        ...newScale,
                        items: [...newScale.items, { q: '', gu: '' }],
                      })
                    }
                    className="text-xs font-bold text-teal-700 hover:underline flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Question
                  </button>
                </div>

                {newScale.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-2.5 bg-slate-50 rounded-lg border border-slate-200"
                  >
                    <input
                      type="text"
                      required
                      placeholder={`Q${idx + 1} in English`}
                      value={item.q}
                      onChange={(e) => {
                        const updated = [...newScale.items];
                        updated[idx].q = e.target.value;
                        setNewScale({ ...newScale, items: updated });
                      }}
                      className="px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded"
                    />
                    <input
                      type="text"
                      placeholder={`પ્રશ્ન ${idx + 1} ગુજરાતીમાં`}
                      value={item.gu}
                      onChange={(e) => {
                        const updated = [...newScale.items];
                        updated[idx].gu = e.target.value;
                        setNewScale({ ...newScale, items: updated });
                      }}
                      className="px-2.5 py-1.5 text-xs bg-white border border-slate-300 rounded"
                    />
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-200 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold text-white bg-teal-700 hover:bg-teal-800 rounded-lg"
                >
                  Save Scale
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}