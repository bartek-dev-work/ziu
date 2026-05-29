import { useEffect, useRef, useState } from 'react';
import { Step1 } from './Step1';
import { Step2 } from './Step2';
import { Step3 } from './Step3';
import { Step1Data, Step2Data } from './schemas';
import styles from './registration.module.css';
// LAB 12 / Zadanie A — zdarzenia niestandardowe lejka rejestracji
import { trackFormAbandon, trackFormSubmit } from '../../analytics/plausible';

type StepNum = 1 | 2 | 3;

const STEP_TITLES: Record<StepNum, string> = {
  1: 'Krok 1 · Dane osobowe',
  2: 'Krok 2 · Preferencje',
  3: 'Krok 3 · Podsumowanie i potwierdzenie',
};

type MockResponse = { status: number };

// Mock backend: any email containing "taken" returns 409; "crash" returns 500; otherwise 200.
async function registerUser(payload: {
  step1: Step1Data;
  step2: Step2Data;
}): Promise<MockResponse> {
  await new Promise((r) => setTimeout(r, 700));
  const email = payload.step1.email.toLowerCase();
  if (email.includes('taken')) return { status: 409 };
  if (email.includes('crash')) return { status: 500 };
  return { status: 200 };
}

export default function MultiStepForm() {
  const [currentStep, setCurrentStep] = useState<StepNum>(1);
  const [step1, setStep1] = useState<Step1Data | undefined>();
  const [step2, setStep2] = useState<Step2Data | undefined>();
  const [emailServerError, setEmailServerError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  // LAB 12 / Zadanie A — śledzenie porzucenia formularza.
  // Refy są aktualizowane synchronicznie, by cleanup unmountu (raz, przy
  // odmontowaniu) odczytał ostatni krok i to, czy doszło do wysłania.
  const lastStepRef = useRef<StepNum>(1);
  const submittedRef = useRef(false);
  lastStepRef.current = currentStep;
  submittedRef.current = submitted;

  useEffect(() => {
    headingRef.current?.focus();
  }, [currentStep, submitted]);

  // Zdarzenie niestandardowe #2: porzucenie formularza.
  // Jeśli komponent zostaje odmontowany (zmiana widoku / opuszczenie ekranu)
  // bez wysłania, raportujemy ostatni osiągnięty krok — dane do analizy drop-off.
  useEffect(() => {
    return () => {
      if (!submittedRef.current) {
        trackFormAbandon(lastStepRef.current);
      }
    };
  }, []);

  const handleStep1Complete = (data: Step1Data) => {
    setStep1(data);
    setEmailServerError(null);
    setCurrentStep(2);
  };

  const handleStep2Back = (partial: Step2Data) => {
    setStep2(partial);
    setCurrentStep(1);
  };

  const handleStep2Complete = (data: Step2Data) => {
    setStep2(data);
    setCurrentStep(3);
  };

  const handleStep3Back = () => setCurrentStep(2);

  const handleFinalSubmit = async (opts: {
    onEmailTaken: (message: string) => void;
    onServerError: (message: string) => void;
  }) => {
    if (!step1 || !step2) return;
    const res = await registerUser({ step1, step2 });
    if (res.status === 200) {
      // Zdarzenie niestandardowe #3: udana konwersja (submit).
      // Nie przesyłamy treści pól — wyłącznie fakt i metoda (minimalizacja RODO).
      trackFormSubmit('multi-step');
      setSubmitted(true);
      return;
    }
    if (res.status === 409) {
      const msg = 'Ten adres e-mail jest już zarejestrowany';
      setEmailServerError(msg);
      opts.onEmailTaken(msg);
      setCurrentStep(1);
      return;
    }
    opts.onServerError('Błąd serwera, spróbuj ponownie');
  };

  if (submitted) {
    return (
      <main aria-label="Formularz rejestracji" className={styles.shell}>
        <div className={styles.success} role="status">
          <h2 tabIndex={-1} ref={headingRef}>
            Rejestracja zakończona sukcesem
          </h2>
          <p>
            Witaj, {step1?.firstName}! Konto zostało utworzone dla adresu{' '}
            <strong>{step1?.email}</strong>.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main aria-label="Formularz rejestracji" className={styles.shell}>
      <nav aria-label="Postęp rejestracji" className={styles.breadcrumb}>
        <ol>
          {([1, 2, 3] as StepNum[]).map((n) => (
            <li
              key={n}
              aria-current={currentStep === n ? 'step' : undefined}
              className={`${styles.crumb} ${
                currentStep === n ? styles.crumbActive : ''
              } ${currentStep > n ? styles.crumbDone : ''}`}
            >
              <span className={styles.crumbNum} aria-hidden="true">
                {n}
              </span>
              <span className={styles.crumbLabel}>
                {n === 1 ? 'Dane' : n === 2 ? 'Preferencje' : 'Podsumowanie'}
              </span>
            </li>
          ))}
        </ol>
      </nav>

      <h2 tabIndex={-1} ref={headingRef} className={styles.title}>
        {STEP_TITLES[currentStep]}
      </h2>

      {currentStep === 1 && (
        <Step1
          defaultValues={step1}
          emailServerError={emailServerError}
          onComplete={handleStep1Complete}
        />
      )}
      {currentStep === 2 && (
        <Step2
          defaultValues={step2}
          onBack={handleStep2Back}
          onComplete={handleStep2Complete}
        />
      )}
      {currentStep === 3 && step1 && step2 && (
        <Step3
          step1={step1}
          step2={step2}
          onBack={handleStep3Back}
          onSubmit={handleFinalSubmit}
        />
      )}
    </main>
  );
}
