import { useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  GLOW_PROFILES,
  PageRoute,
  QUIZ_QUESTIONS,
  calculateQuizResult,
  getProductById,
} from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { SafeImage } from '../components/SafeImage';

interface SkinAgeQuizPageProps {
  onNavigate: (route: PageRoute, options?: { productId?: string }) => void;
}

export function SkinAgeQuizPage({ onNavigate }: SkinAgeQuizPageProps) {
  const { saveQuizResult, quizResult, addMultipleToBag, setRoutinePreset } = useStore();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [activeResult, setActiveResult] = useState(() =>
    quizResult
      ? { profile: quizResult.profile, score: quizResult.score }
      : { profile: GLOW_PROFILES['hydration-hero'], score: 82 }
  );
  const [hasCompleted, setHasCompleted] = useState(Boolean(quizResult));
  const resultsRef = useRef<HTMLDivElement | null>(null);

  const currentQuestion = QUIZ_QUESTIONS[step];
  const progressPct = Math.round(((step + 1) / QUIZ_QUESTIONS.length) * 100);
  const selectedAnswer = answers[currentQuestion.id];

  const handleSelect = (optionLabel: string) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionLabel }));
  };

  const scrollToResults = () => {
    window.setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleNext = () => {
    if (step < QUIZ_QUESTIONS.length - 1) {
      setStep((s) => s + 1);
    } else {
      const computed = calculateQuizResult(answers);
      setActiveResult(computed);
      setHasCompleted(true);
      saveQuizResult(computed.profile, computed.score);
      scrollToResults();
    }
  };

  const handlePreviewSample = () => {
    const sample = {
      profile: GLOW_PROFILES['hydration-hero'],
      score: GLOW_PROFILES['hydration-hero'].defaultScore,
    };
    setActiveResult(sample);
    scrollToResults();
  };

  const handleRestart = () => {
    setStep(0);
    setAnswers({});
    setHasCompleted(false);
  };

  const recommendedProducts = activeResult.profile.productIds.map(getProductById);
  const recommendedTotal = recommendedProducts.reduce((sum, p) => sum + p.price, 0);

  return (
    <div className="animate-fade-in">
      {/* Quiz Header */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pt-12 pb-8">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-4">
          <p className="font-body text-label-md text-primary">
            60-Second Interactive Experience
          </p>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
            What&apos;s Your Skin Age?
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Your birth age is just one number. Let&apos;s discover what your skin is telling you.
          </p>
        </div>
      </section>

      {/* Interactive Quiz Card */}
      <section className="max-w-4xl mx-auto px-4 md:px-8 pb-12">
        <div className="bg-secondary-container border border-outline-variant rounded-lg p-8 md:p-12 flex flex-col gap-8">
          {/* Progress Bar */}
          <div className="flex flex-col gap-1">
            <div className="flex items-center justify-between font-body text-label-md text-on-secondary-container">
              <span>
                Question {step + 1} of {QUIZ_QUESTIONS.length}
              </span>
              <span className="tabular-nums">{progressPct}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-surface-container-lowest overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Question Body */}
          <div className="flex flex-col gap-6">
            <h2 className="font-headline text-headline-md text-on-secondary-container text-balance">
              {currentQuestion.question}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {currentQuestion.options.map((opt) => {
                const active = selectedAnswer === opt.label;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => handleSelect(opt.label)}
                    className={`text-left border rounded-md p-4 font-title text-title-md transition-colors cursor-pointer ${
                      active
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface-container-lowest text-on-surface border-outline-variant hover:border-primary hover:bg-primary-container'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-outline-variant">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                disabled={step === 0}
                className="inline-flex items-center gap-1 rounded-full bg-surface-container-lowest border border-outline-variant px-6 py-2 font-body text-label-lg text-on-surface hover:bg-surface-container disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                Back
              </button>
              {Object.keys(answers).length > 0 && (
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center gap-1 rounded-full px-4 py-2 font-body text-label-md text-on-secondary-container hover:underline cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Restart
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handlePreviewSample}
                className="inline-flex items-center rounded-full px-6 py-2 font-body text-label-md text-on-secondary-container underline hover:text-primary cursor-pointer"
              >
                Preview Sample Result
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center rounded-full bg-primary text-on-primary px-8 py-2 font-body text-label-lg whitespace-nowrap hover:bg-on-primary-container cursor-pointer"
              >
                {step === QUIZ_QUESTIONS.length - 1 ? 'See My Profile' : 'Next Question'}
              </button>
            </div>
          </div>
        </div>

        {/* Results Panel */}
        <div
          ref={resultsRef}
          className="mt-8 bg-surface-container-lowest border border-outline-variant rounded-lg p-8 md:p-12 flex flex-col gap-8 scroll-mt-28"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-outline-variant pb-8">
            <div className="flex flex-col gap-1">
              <span className="font-body text-label-md text-primary">
                {hasCompleted ? 'Your Saved Glow Profile' : 'Sample Glow Profile'}
              </span>
              <h2 className="font-headline text-headline-lg text-on-surface text-balance">
                Your Glow Profile is: {activeResult.profile.name}
              </h2>
              <p className="font-body text-body-md text-on-surface-variant max-w-prose">
                {activeResult.profile.description}
              </p>
            </div>

            <div className="bg-secondary-container border border-outline-variant rounded-lg p-6 text-center shrink-0">
              <span className="font-body text-label-md text-on-secondary-container block">
                Skin Profile Score
              </span>
              <span className="font-headline text-display-lg text-primary tabular-nums">
                {activeResult.score}
                <span className="text-headline-sm text-on-surface-variant">/100</span>
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h3 className="font-headline text-headline-md text-on-surface">
              Recommended Routine for You
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recommendedProducts.map((product, index) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => onNavigate('product', { productId: product.id })}
                  className="bg-surface-container-low hover:bg-secondary-container border border-outline-variant rounded-md p-4 flex items-center gap-4 text-left transition-colors cursor-pointer"
                >
                  <SafeImage
                    src={product.image}
                    alt={product.imageAlt}
                    className="w-16 h-16 rounded object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <span className="font-body text-label-sm text-primary block">
                      Step {index + 1} · {product.category}
                    </span>
                    <p className="font-title text-title-md text-on-surface truncate">
                      {product.name}
                    </p>
                    <p className="font-body text-label-md text-on-surface-variant tabular-nums">
                      ${product.price}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-outline-variant">
            <p className="font-body text-label-sm text-on-surface-variant max-w-md">
              Your Glow Profile is an entertainment and skincare-guidance tool, not a medical or dermatological assessment.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  addMultipleToBag(
                    recommendedProducts.map((p) => p.id),
                    `Added ${activeResult.profile.name} routine`
                  )
                }
                className="inline-flex items-center justify-center rounded-full bg-surface-container text-on-surface border border-outline-variant px-6 py-4 font-body text-label-lg whitespace-nowrap hover:bg-secondary-container cursor-pointer"
              >
                Add All — ${recommendedTotal}
              </button>
              <button
                type="button"
                onClick={() => {
                  setRoutinePreset({
                    skinType: activeResult.profile.recommendedSkinType,
                    goal: activeResult.profile.recommendedGoal,
                    size: 'Simple',
                  });
                  onNavigate('routine-builder');
                }}
                className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-8 py-4 font-body text-label-lg whitespace-nowrap hover:bg-on-primary-container cursor-pointer"
              >
                Customize This Routine
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
