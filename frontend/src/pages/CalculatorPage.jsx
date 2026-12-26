import { API_URL } from '../config/api';
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ChevronRight, Copy, Share2, Lightbulb, AlertTriangle, 
  CheckCircle2, Settings2, Heart, Info, Share 
} from 'lucide-react';
import { masterCategories } from '../data/inventory';
import { getCalculatorDefinition, createSlug } from '../data/engine';
import { useLocalStorage } from '../hooks/useLocalStorage';
import AdSense from '../components/AdSense';

// Safe formula evaluator for custom Admin-created calculators
function evaluateCustomFormula(formulaStr, values) {
  const a = parseFloat(values.a ?? values.length ?? values.valueA ?? 0) || 0;
  const b = parseFloat(values.b ?? values.width ?? values.valueB ?? 0) || 0;
  const c = parseFloat(values.c ?? values.height ?? values.valueC ?? 0) || 0;

  if (!formulaStr) return a + b;

  const cleaned = formulaStr.toLowerCase().replace(/\s+/g, '');

  // Support word-style formulas like number+number
  if (cleaned.includes('+') && !cleaned.includes('-') && !cleaned.includes('*') && !cleaned.includes('/')) {
    return a + b;
  }
  if (cleaned.includes('-') && !cleaned.includes('+') && !cleaned.includes('*') && !cleaned.includes('/')) {
    return Math.abs(a - b);
  }
  if (cleaned.includes('*') || cleaned.includes('×') || cleaned.includes('x')) {
    return a * b;
  }
  if (cleaned.includes('/') || cleaned.includes('÷')) {
    return b !== 0 ? a / b : 0;
  }
  if (cleaned.includes('%')) {
    return (a / 100) * b;
  }

  // Fallback based on keywords
  if (cleaned.includes('add') || cleaned.includes('sum') || cleaned.includes('plus')) {
    return a + b;
  }
  if (cleaned.includes('subtract') || cleaned.includes('minus') || cleaned.includes('difference')) {
    return Math.abs(a - b);
  }
  if (cleaned.includes('multiply') || cleaned.includes('product')) {
    return a * b;
  }
  if (cleaned.includes('divide') || cleaned.includes('quotient')) {
    return b !== 0 ? a / b : 0;
  }

  // Default to addition if formula is unrecognized (safe for addition tool)
  return a + b;
}

export default function CalculatorPage() {
  const { slug } = useParams();
  const [values, setValues] = useState({});
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);
  const [dbOverride, setDbOverride] = useState(null);

  const [unitSystem, setUnitSystem] = useLocalStorage('preferredUnit', 'imperial');
  const [favorites, setFavorites] = useLocalStorage('favorites', []);
  const [recentlyUsed, setRecentlyUsed] = useLocalStorage('recentlyUsed', []);

  // Fetch DB calculator override or custom calculator
  useEffect(() => {
    fetch(`${API_URL}/calculators/${slug}`)
      .then(res => res.ok ? res.json() : null)
      .then(data => { if (data) setDbOverride(data); })
      .catch(() => {});
  }, [slug]);

  // Find in hardcoded inventory
  let foundTitle = '';
  let foundCategory = null;

  for (const category of masterCategories) {
    const match = category.calculators.find(
      (calc) => createSlug(typeof calc === 'string' ? calc : calc.title) === slug
    );
    if (match) {
      foundTitle = typeof match === 'string' ? match : match.title;
      foundCategory = category;
      break;
    }
  }

  let calculator = null;

  if (foundTitle) {
    calculator = getCalculatorDefinition(foundTitle, foundCategory.name);
    if (dbOverride) {
      calculator = {
        ...calculator,
        title: dbOverride.title || calculator.title,
        description: dbOverride.description || calculator.description,
        formula: dbOverride.formula || calculator.formula,
        example: dbOverride.example || calculator.example,
        tips: dbOverride.tips || calculator.tips,
        mistakes: dbOverride.mistakes || calculator.mistakes,
        faqs: dbOverride.faqs?.length ? dbOverride.faqs : calculator.faqs,
      };
    }
  } else if (dbOverride) {
    // Custom calculator created in Admin Panel
    calculator = {
      title: dbOverride.title,
      category: dbOverride.category || 'General DIY',
      description: dbOverride.description || `Calculate ${dbOverride.title}.`,
      inputs: dbOverride.inputs?.length ? dbOverride.inputs : [
        { id: 'a', label: 'Value A', unit: '', placeholder: 'e.g. 5' },
        { id: 'b', label: 'Value B', unit: '', placeholder: 'e.g. 5' }
      ],
      calculate: (v) => {
        const a = parseFloat(v.a ?? v.length ?? 0) || 0;
        const b = parseFloat(v.b ?? v.width ?? 0) || 0;
        const output = evaluateCustomFormula(dbOverride.formula, v);

        return {
          primaryResult: Number(output.toFixed(2)).toLocaleString(),
          primaryUnit: 'units',
          details: [
            { label: 'Input A', value: a, type: 'normal' },
            { label: 'Input B', value: b, type: 'normal' },
            { label: 'Formula Used', value: dbOverride.formula || 'A + B', type: 'highlight' },
            { label: 'Calculated Result', value: Number(output.toFixed(2)).toLocaleString(), type: 'success' }
          ]
        };
      },
      formula: dbOverride.formula || 'Result = A + B',
      example: dbOverride.example || 'Enter values above to calculate.',
      tips: dbOverride.tips || 'Verify your measurements.',
      mistakes: dbOverride.mistakes || 'Incorrect unit conversion.',
      faqs: dbOverride.faqs || []
    };
    foundCategory = masterCategories[0];
  }

  useEffect(() => {
    setValues({});
    setResult(null);
    setCopied(false);
  }, [slug]);

  useEffect(() => {
    if (slug) {
      setRecentlyUsed(prev => [slug, ...prev.filter(id => id !== slug)].slice(0, 5));
    }
  }, [slug, setRecentlyUsed]);

  if (!calculator) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-slate-800 dark:text-white mb-4">Calculator Not Found</h1>
        <Link to="/calculators" className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-semibold">
          Back to All Calculators
        </Link>
      </div>
    );
  }

  const isFavorite = favorites.includes(slug);
  const toggleFavorite = () => {
    setFavorites(isFavorite ? favorites.filter(id => id !== slug) : [...favorites, slug]);
  };

  const handleInputChange = (e, inputId) => {
    const val = e.target.value;
    if (val === '' || parseFloat(val) >= 0) {
      setValues({ ...values, [inputId]: val });
    }
  };

  const handleCalculate = (e) => {
    e.preventDefault();
    const calcResult = calculator.calculate(values, unitSystem);
    setResult(calcResult);
    setCopied(false);
    setTimeout(() => {
      document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);
  };

  const handleReset = () => {
    setValues({});
    setResult(null);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!result) return;
    const text = `Results for ${calculator.title}:\n${result.primaryResult} ${result.primaryUnit}\n\n${result.details?.map(d => `${d.label}: ${d.value}`).join('\n')}`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try { await navigator.share({ title: calculator.title, url: window.location.href }); } catch {}
    } else {
      await navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const showUnitToggle = !calculator.title.toLowerCase().includes('cost') &&
                         !calculator.title.toLowerCase().includes('budget') &&
                         !calculator.title.toLowerCase().includes('solar') &&
                         !calculator.title.toLowerCase().includes('percentage') &&
                         !calculator.title.toLowerCase().includes('ratio');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <nav className="flex items-center text-sm text-slate-500 dark:text-slate-400 mb-6 flex-wrap">
        <Link to="/" className="hover:text-blue-600">Home</Link>
        <ChevronRight size={16} className="mx-1" />
        <Link to="/calculators" className="hover:text-blue-600">Calculators</Link>
        <ChevronRight size={16} className="mx-1" />
        <Link to={`/categories/${foundCategory.slug}`} className="hover:text-blue-600">{foundCategory.name}</Link>
        <ChevronRight size={16} className="mx-1" />
        <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">{calculator.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-8">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <h1 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white">{calculator.title}</h1>
                <button onClick={toggleFavorite} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
                  <Heart size={24} className={isFavorite ? 'fill-rose-500 text-rose-500' : 'text-slate-400'} />
                </button>
              </div>
              <p className="text-lg text-slate-600 dark:text-slate-300">{calculator.description}</p>
            </div>

            {showUnitToggle && (
              <div className="inline-flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700 self-start md:mt-2">
                <button type="button" onClick={() => setUnitSystem('imperial')} className={`px-4 py-2 text-sm font-bold rounded-lg ${unitSystem === 'imperial' ? 'bg-blue-600 text-white' : 'text-slate-500'}`}>ft</button>
                <button type="button" onClick={() => setUnitSystem('metric')} className={`px-4 py-2 text-sm font-bold rounded-lg ${unitSystem === 'metric' ? 'bg-blue-600 text-white' : 'text-slate-500'}`}>m</button>
              </div>
            )}
          </div>

          <AdSense format="horizontal" />

          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 md:p-8">
            <form onSubmit={handleCalculate} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {calculator.inputs.map((input) => {
                  const dynamicUnit = (input.unit === 'ft' && unitSystem === 'metric') ? 'm' :
                                      (input.unit === 'in' && unitSystem === 'metric') ? 'cm' : input.unit;
                  return (
                    <div key={input.id}>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                        {input.label} {dynamicUnit && `(${dynamicUnit})`}
                      </label>
                      <input
                        type="number" step="any" min="0" required
                        value={values[input.id] ?? ''}
                        onKeyDown={(e) => { if (['-', 'e', 'E', '+'].includes(e.key)) e.preventDefault(); }}
                        onChange={(e) => handleInputChange(e, input.id)}
                        className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500"
                        placeholder={input.placeholder}
                      />
                    </div>
                  );
                })}
              </div>

              {calculator.advancedInputs?.length > 0 && (
                <details className="group border border-slate-200 dark:border-slate-700 rounded-lg bg-slate-50 dark:bg-slate-800/30">
                  <summary className="flex items-center justify-between cursor-pointer p-4 font-semibold text-slate-700 dark:text-slate-300">
                    <span className="flex items-center gap-2"><Settings2 size={18} className="text-blue-500" /> Advanced Options</span>
                    <ChevronRight size={18} className="group-open:rotate-90 transition-transform" />
                  </summary>
                  <div className="p-4 border-t border-slate-200 dark:border-slate-700 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {calculator.advancedInputs.map((adv) => (
                      <div key={adv.id}>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{adv.label}</label>
                        {adv.type === 'select' ? (
                          <select
                            value={values[adv.id] ?? adv.defaultValue}
                            onChange={(e) => handleInputChange(e, adv.id)}
                            className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                          >
                            {adv.options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                          </select>
                        ) : (
                          <input
                            type="number" step="any" min="0"
                            value={values[adv.id] ?? adv.defaultValue}
                            onChange={(e) => handleInputChange(e, adv.id)}
                            className="w-full px-4 py-2 border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </details>
              )}

              <div className="flex gap-4 pt-4">
                <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg">Calculate</button>
                <button type="button" onClick={handleReset} className="px-6 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold py-3 rounded-lg">Reset</button>
              </div>
            </form>
          </div>

          {result && (
            <div id="results-section" className="bg-white dark:bg-slate-900 rounded-xl shadow-md border-2 border-blue-500 overflow-hidden">
              <div className="bg-blue-600 px-6 py-4">
                <h2 className="text-xl font-bold text-white flex items-center gap-2"><CheckCircle2 size={24} /> Calculation Results</h2>
              </div>
              <div className="p-6 md:p-8">
                <div className="flex flex-col items-center bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 mb-8 border border-blue-100 dark:border-blue-800">
                  <span className="text-sm font-semibold text-blue-600 uppercase mb-2">Total Required</span>
                  <div className="text-5xl font-extrabold text-blue-900 dark:text-white">
                    {result.primaryResult} <span className="text-xl font-medium text-blue-700 dark:text-blue-300">{result.primaryUnit}</span>
                  </div>
                </div>

                {result.details?.length > 0 && (
                  <div className="space-y-3">
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4 border-b border-slate-200 dark:border-slate-700 pb-2">Detailed Breakdown</h3>
                    {result.details.map((d, idx) => (
                      <div key={idx} className="flex justify-between items-center p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 text-slate-700 dark:text-slate-300">
                        <span className="flex items-center gap-2"><Info size={16} className="text-slate-400" /> {d.label}</span>
                        <span className="font-semibold">{d.value}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex gap-3 mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
                  <button type="button" onClick={handleCopy} className="flex items-center gap-2 px-5 py-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg text-sm font-semibold text-slate-800 dark:text-slate-100">
                    {copied ? 'Copied!' : 'Copy Full Results'}
                  </button>
                  <button type="button" onClick={handleShare} className="flex items-center gap-2 px-5 py-2.5 bg-slate-100 dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg text-sm font-semibold text-slate-800 dark:text-slate-100">
                    <Share size={16} /> Share
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="prose prose-slate dark:prose-invert max-w-none space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">Calculation Explanation & Formula</h2>
              <div className="bg-slate-100 dark:bg-slate-800 p-5 rounded-lg font-mono text-sm text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 whitespace-pre-line">
                {calculator.formula}
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-3">Worked Example</h3>
              <p className="text-slate-600 dark:text-slate-300">{calculator.example}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-emerald-50 dark:bg-emerald-900/20 p-5 rounded-lg border border-emerald-100 dark:border-emerald-900/50">
                <h4 className="flex items-center gap-2 text-emerald-800 dark:text-emerald-400 font-bold mb-2"><Lightbulb size={18} /> Practical Tips</h4>
                <p className="text-emerald-900 dark:text-emerald-100 text-sm m-0">{calculator.tips}</p>
              </div>
              <div className="bg-rose-50 dark:bg-rose-900/20 p-5 rounded-lg border border-rose-100 dark:border-rose-900/50">
                <h4 className="flex items-center gap-2 text-rose-800 dark:text-rose-400 font-bold mb-2"><AlertTriangle size={18} /> Common Mistakes</h4>
                <p className="text-rose-900 dark:text-rose-100 text-sm m-0">{calculator.mistakes}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1 space-y-8">
          <div className="sticky top-24"><AdSense format="rectangle" /></div>
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 p-6">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Frequently Asked Questions</h3>
            <div className="space-y-4">
              {calculator.faqs?.map((faq, idx) => (
                <div key={idx}>
                  <h4 className="font-semibold text-slate-800 dark:text-slate-200 text-sm mb-1">{faq.q}</h4>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}