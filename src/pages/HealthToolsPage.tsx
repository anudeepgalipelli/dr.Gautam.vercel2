import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon } from '../components/Icons';
import { CtaBanner, PageHero } from '../components/Layout';

type QuestionKey = 'age' | 'waist' | 'activity' | 'family';

const IDRS_QUESTIONS: {
  key: QuestionKey;
  label: string;
  options: [string, number][];
}[] = [
  {
    key: 'age',
    label: 'Age',
    options: [
      ['Under 35 years', 0],
      ['35 – 49 years', 20],
      ['50 years or above', 30],
    ],
  },
  {
    key: 'waist',
    label: 'Waist (measured at the navel)',
    options: [
      ['Women under 80 cm · Men under 90 cm', 0],
      ['Women 80 – 89 cm · Men 90 – 99 cm', 10],
      ['Women 90 cm or more · Men 100 cm or more', 20],
    ],
  },
  {
    key: 'activity',
    label: 'Physical activity',
    options: [
      ['Regular vigorous exercise or strenuous work', 0],
      ['Regular moderate exercise or moderate work', 10],
      ['Mild exercise or light activity', 20],
      ['No exercise, sitting most of the day', 30],
    ],
  },
  {
    key: 'family',
    label: 'Family history of diabetes',
    options: [
      ['Neither parent has diabetes', 0],
      ['One parent has diabetes', 10],
      ['Both parents have diabetes', 20],
    ],
  },
];

function getIdrsResult(score: number) {
  if (score >= 60) {
    return {
      tone: 'bg-red-50 text-red-900 ring-red-200',
      bar: 'bg-red-500',
      title: 'High risk',
      text: 'A score of 60 or more means a high chance of having or developing diabetes. Please get a fasting sugar and HbA1c test and consult a doctor soon.',
    };
  }
  if (score >= 30) {
    return {
      tone: 'bg-amber-50 text-amber-900 ring-amber-200',
      bar: 'bg-amber-500',
      title: 'Moderate risk',
      text: 'A score of 30 to 50 means a moderate risk. A blood sugar test is worth doing, along with more activity and a closer watch on your waist.',
    };
  }
  return {
    tone: 'bg-emerald-50 text-emerald-900 ring-emerald-200',
    bar: 'bg-emerald-500',
    title: 'Low risk',
    text: 'A score under 30 means a low risk. Keep active and recheck every few years, or sooner if things change.',
  };
}

function DiabetesRiskCalculator() {
  const [answers, setAnswers] = useState<Partial<Record<QuestionKey, number>>>({});
  const complete = IDRS_QUESTIONS.every((q) => answers[q.key] !== undefined);
  const score = IDRS_QUESTIONS.reduce((sum, q) => sum + (answers[q.key] ?? 0), 0);
  const result = getIdrsResult(score);

  return (
    <div className="rounded-3xl border border-sand-200 bg-white p-7 shadow-[0_14px_40px_-24px_rgba(13,59,79,0.28)] md:p-10">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-pine-700">Diabetes</p>
      <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-navy md:text-4xl">
        Indian Diabetes Risk Score
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
        Four quick questions, developed for Indian adults by the Madras Diabetes Research Foundation.
      </p>

      <div className="mt-8 space-y-6">
        {IDRS_QUESTIONS.map((q) => (
          <fieldset key={q.key}>
            <legend className="text-sm font-bold text-navy md:text-base">{q.label}</legend>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {q.options.map(([label, pts]) => {
                const selected = answers[q.key] === pts;
                return (
                  <label
                    key={label}
                    className={`flex cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium ring-1 transition-colors ${
                      selected
                        ? 'bg-pine-900 text-white ring-pine-900'
                        : 'bg-sand/60 text-ink ring-sand-200 hover:ring-pine-500'
                    }`}
                  >
                    <input
                      type="radio"
                      name={q.key}
                      className="sr-only"
                      checked={selected}
                      onChange={() => setAnswers((prev) => ({ ...prev, [q.key]: pts }))}
                    />
                    <span
                      className={`size-4 shrink-0 rounded-full border-2 ${
                        selected ? 'border-gold bg-gold' : 'border-pine-200'
                      }`}
                    />
                    <span>{label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      <div aria-live="polite" className="mt-8">
        {complete ? (
          <div className={`rounded-2xl p-6 ring-1 ${result.tone}`}>
            <div className="flex items-baseline justify-between gap-4">
              <p className="font-serif text-2xl font-medium">{result.title}</p>
              <p className="font-serif text-3xl font-medium">
                {score}
                <span className="text-base font-normal opacity-75"> / 100</span>
              </p>
            </div>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-black/10">
              <div className={`h-full rounded-full transition-all duration-700 ${result.bar}`} style={{ width: `${score}%` }} />
            </div>
            <p className="mt-4 text-sm leading-relaxed">{result.text}</p>
          </div>
        ) : (
          <p className="rounded-2xl bg-sand/60 p-5 text-sm text-muted ring-1 ring-sand-200">
            Answer all four questions to see your score.
          </p>
        )}
      </div>
    </div>
  );
}

function getBmiResult(bmi: number) {
  if (bmi < 18.5) {
    return {
      label: 'Underweight',
      tone: 'text-sky-700',
      text: 'Below the healthy range. Poor appetite or weight loss can have a medical cause worth checking.',
    };
  }
  if (bmi < 23) {
    return {
      label: 'Healthy weight',
      tone: 'text-emerald-700',
      text: 'Within the healthy range for Indian adults. Keep it there with regular activity and balanced meals.',
    };
  }
  if (bmi < 25) {
    return {
      label: 'Overweight',
      tone: 'text-amber-700',
      text: 'Above the healthy range for Indian adults, who develop diabetes and BP at lower weights than Western cut-offs suggest.',
    };
  }
  return {
    label: 'Obese',
    tone: 'text-red-700',
    text: 'In the obese range for Indian adults. This raises the risk of diabetes, BP, fatty liver and heart disease, so a check-up is worthwhile.',
  };
}

function BmiCalculator() {
  const [heightCm, setHeightCm] = useState('');
  const [weightKg, setWeightKg] = useState('');

  const h = Number(heightCm) / 100;
  const w = Number(weightKg);
  const bmi = h > 0.9 && h < 2.5 && w > 20 && w < 300 ? w / (h * h) : null;
  const info = bmi !== null ? getBmiResult(bmi) : null;
  const markerPct = bmi !== null ? Math.min(100, Math.max(0, ((bmi - 15) / 20) * 100)) : 0;

  return (
    <div className="rounded-3xl border border-sand-200 bg-white p-7 shadow-[0_14px_40px_-24px_rgba(13,59,79,0.28)] md:p-10">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-pine-700">Weight</p>
      <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-navy md:text-4xl">BMI calculator</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
        Uses the cut-offs recommended for Indian adults.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-bold text-navy">
          Height (cm)
          <input
            type="number"
            inputMode="decimal"
            min="90"
            max="250"
            placeholder="e.g. 165"
            value={heightCm}
            onChange={(e) => setHeightCm(e.target.value)}
            className="mt-2 w-full rounded-xl border border-sand-200 bg-sand/40 px-4 py-3 text-base font-medium text-ink outline-none focus:border-pine-700 focus:ring-2 focus:ring-pine-100"
          />
        </label>
        <label className="block text-sm font-bold text-navy">
          Weight (kg)
          <input
            type="number"
            inputMode="decimal"
            min="20"
            max="300"
            placeholder="e.g. 68"
            value={weightKg}
            onChange={(e) => setWeightKg(e.target.value)}
            className="mt-2 w-full rounded-xl border border-sand-200 bg-sand/40 px-4 py-3 text-base font-medium text-ink outline-none focus:border-pine-700 focus:ring-2 focus:ring-pine-100"
          />
        </label>
      </div>

      <div aria-live="polite" className="mt-8">
        <div className="relative h-3 rounded-full bg-gradient-to-r from-sky-400 via-emerald-400 via-45% to-red-500">
          {bmi !== null && (
            <span
              className="absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-white bg-navy shadow-lg transition-all duration-500"
              style={{ left: `${markerPct}%` }}
            />
          )}
        </div>
        <div className="mt-2 flex justify-between text-xs font-semibold text-muted">
          <span>15</span>
          <span>18.5</span>
          <span>23</span>
          <span>25</span>
          <span>35+</span>
        </div>

        {bmi !== null && info ? (
          <div className="mt-6">
            <p className="font-serif text-5xl font-medium text-navy">{bmi.toFixed(1)}</p>
            <p className={`mt-1 text-lg font-bold ${info.tone}`}>{info.label}</p>
            <p className="mt-3 text-sm leading-relaxed text-muted">{info.text}</p>
          </div>
        ) : (
          <p className="mt-6 text-sm text-muted">Enter your height and weight to see your BMI.</p>
        )}
      </div>
    </div>
  );
}

export function HealthToolsPage() {
  return (
    <>
      <PageHero
        breadcrumb={[{ label: 'Home', to: '/' }, { label: 'Health tools' }]}
        eyebrow="Health tools"
        title="Check your risk in two minutes."
        subtitle="A diabetes risk score and a BMI calculator made for Indian adults. Your answers stay on your device."
      />

      <section className="bg-cream py-14 md:py-20">
        <div className="mx-auto max-w-[90rem] space-y-8 px-5 md:px-8">
          <div className="grid items-start gap-8 lg:grid-cols-2">
            <DiabetesRiskCalculator />
            <BmiCalculator />
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-gold-200 bg-[#fdfaf4] p-6 md:flex-row md:items-center">
            <p className="text-sm leading-relaxed text-muted">
              These tools are for awareness only. BMI and the risk score are screening measures, not a diagnosis, and do not replace a consultation and blood tests.
            </p>
            <Link
              to="/contact#appointment"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-pine-700 px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-pine-900"
            >
              <span>Book a check-up</span>
              <ArrowRightIcon className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
