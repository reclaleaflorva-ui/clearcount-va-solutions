import { useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw, Sparkles } from 'lucide-react';
import {
  QUIZ_CADENCE_MAP,
  QUIZ_QUESTIONS,
  QUIZ_SERVICE_MAP,
  type ServiceOption,
} from '../data/clearCountData';

interface QuizSectionProps {
  onRecommendService: (service: ServiceOption) => void;
}

export function QuizSection({ onRecommendService }: QuizSectionProps) {
  const [quizStep, setQuizStep] = useState(0);
  const [answers, setAnswers] = useState<(string | null)[]>([null, null, null]);
  const [showError, setShowError] = useState(false);
  const [showResult, setShowResult] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[quizStep];
  const progressPercent = Math.round(((quizStep + 1) / QUIZ_QUESTIONS.length) * 100);

  const handleSelectOption = (value: string) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[quizStep] = value;
      return next;
    });
    setShowError(false);
  };

  const handleBack = () => {
    if (quizStep > 0) {
      setQuizStep((prev) => prev - 1);
      setShowError(false);
    }
  };

  const handleNext = () => {
    if (!answers[quizStep]) {
      setShowError(true);
      return;
    }

    if (quizStep < QUIZ_QUESTIONS.length - 1) {
      setQuizStep((prev) => prev + 1);
      setShowError(false);
    } else {
      const needKey = answers[0] ?? 'combo';
      const recommendation = QUIZ_SERVICE_MAP[needKey] ?? QUIZ_SERVICE_MAP.combo;
      onRecommendService(recommendation.selectValue);
      setShowResult(true);
    }
  };

  const handleRestart = () => {
    setQuizStep(0);
    setAnswers([null, null, null]);
    setShowError(false);
    setShowResult(false);
  };

  const recommendation = QUIZ_SERVICE_MAP[answers[0] ?? 'combo'] ?? QUIZ_SERVICE_MAP.combo;
  const cadenceNote = QUIZ_CADENCE_MAP[answers[2] ?? 'unsure'] ?? QUIZ_CADENCE_MAP.unsure;

  return (
    <section
      id="quiz"
      className="py-16 lg:py-24 bg-light-surface dark:bg-dark-surface-container-lowest border-t border-light-outline-variant/60 dark:border-dark-outline-variant"
    >
      <div className="max-w-4xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-primary dark:text-dark-on-surface mb-gutter-sm text-balance">
            Let&apos;s Find the Right Support for Your Business
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            Not sure what kind of assistance you need? Answer a few quick questions to discover where ClearCount can help.
          </p>
        </div>

        <div className="rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-low p-gutter-lg sm:p-gutter-xl shadow-sm">
          {!showResult ? (
            <>
              {/* Progress Bar */}
              <div className="mb-gutter-lg">
                <div className="flex items-center justify-between mb-gutter-xs">
                  <span className="font-mono text-mono-md text-light-secondary dark:text-dark-primary tabular-nums">
                    Question {quizStep + 1} of {QUIZ_QUESTIONS.length}
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {progressPercent}%
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-light-surface-container dark:bg-dark-surface-container overflow-hidden">
                  <div
                    className="h-full rounded-full bg-primary-teal transition-all duration-surface-enter"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Question Container */}
              <div>
                <h3
                  id="quiz-question-title"
                  className="font-title text-title-lg text-light-primary dark:text-dark-on-surface mb-gutter-md"
                >
                  {currentQuestion.question}
                </h3>

                <div
                  role="radiogroup"
                  aria-labelledby="quiz-question-title"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"
                >
                  {currentQuestion.options.map((opt) => {
                    const isSelected = answers[quizStep] === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => handleSelectOption(opt.value)}
                        className={`w-full text-left rounded-lg p-gutter-md font-title text-title-md transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal cursor-pointer ${
                          isSelected
                            ? 'border-2 border-primary-teal bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container'
                            : 'border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface hover:border-primary-teal'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                {showError && (
                  <p role="alert" className="mt-gutter-md font-body text-body-sm text-light-error dark:text-dark-error">
                    Please select an option before continuing.
                  </p>
                )}

                <div className="mt-gutter-lg pt-gutter-md border-t border-light-outline-variant/60 dark:border-dark-outline-variant flex items-center justify-between gap-gutter-md">
                  <button
                    type="button"
                    disabled={quizStep === 0}
                    onClick={handleBack}
                    className="inline-flex items-center justify-center gap-gutter-xs rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-primary dark:text-dark-on-surface px-gutter-md py-2.5 font-label text-label-lg disabled:opacity-40 disabled:pointer-events-none hover:bg-light-secondary-container dark:hover:bg-dark-secondary-container transition-colors duration-state-change cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Back</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center justify-center gap-gutter-xs rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-gutter-lg py-2.5 font-label text-label-lg hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal transition-opacity duration-state-change cursor-pointer whitespace-nowrap"
                  >
                    <span>
                      {quizStep === QUIZ_QUESTIONS.length - 1 ? 'See Recommendation' : 'Next'}
                    </span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </>
          ) : (
            /* Quiz Result Panel */
            <div className="flex flex-col gap-gutter-md">
              <div className="inline-flex items-center gap-2 self-start rounded-full bg-light-secondary-container dark:bg-dark-secondary-container px-3 py-1 font-label text-label-sm text-light-on-secondary-container dark:text-dark-on-secondary-container">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Recommended ClearCount Support</span>
              </div>
              <h3 className="font-headline text-headline-md text-light-primary dark:text-dark-on-surface">
                {recommendation.title}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                {recommendation.summary}
              </p>
              <div className="rounded-lg bg-light-surface dark:bg-dark-surface-container p-gutter-md border border-light-outline-variant/70 dark:border-dark-outline-variant">
                <p className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">
                  Suggested cadence: {cadenceNote}
                </p>
              </div>
              <div className="pt-gutter-sm flex flex-wrap items-center gap-gutter-md">
                <a
                  href="#contact"
                  onClick={() => onRecommendService(recommendation.selectValue)}
                  className="inline-flex items-center justify-center gap-gutter-xs rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-gutter-lg py-3 font-label text-label-lg hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-teal whitespace-nowrap"
                >
                  <span>Discuss Your Needs</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={handleRestart}
                  className="inline-flex items-center justify-center gap-gutter-xs rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-primary dark:text-dark-on-surface px-gutter-md py-3 font-label text-label-lg hover:bg-light-secondary-container dark:hover:bg-dark-secondary-container transition-colors duration-state-change cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Restart Quiz</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
