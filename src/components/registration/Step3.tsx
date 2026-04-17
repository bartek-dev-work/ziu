import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  AVAILABLE_CATEGORIES,
  Step1Data,
  Step2Data,
  step3Schema,
  Step3Data,
} from './schemas';
import styles from './registration.module.css';

type Props = {
  step1: Step1Data;
  step2: Step2Data;
  onBack: () => void;
  onSubmit: (opts: {
    onEmailTaken: (message: string) => void;
    onServerError: (message: string) => void;
  }) => Promise<void>;
};

const categoryLabel = (id: string) =>
  AVAILABLE_CATEGORIES.find((c) => c.id === id)?.label ?? id;

export function Step3({ step1, step2, onBack, onSubmit }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
    clearErrors,
  } = useForm<Step3Data>({
    resolver: zodResolver(step3Schema),
    mode: 'onBlur',
    reValidateMode: 'onChange',
    defaultValues: { rodo: false as unknown as true },
  });

  const rootErr = (errors as { root?: { serverError?: { message?: string } } })
    .root?.serverError?.message;

  const submit = handleSubmit(async () => {
    clearErrors('root.serverError');
    await onSubmit({
      onEmailTaken: () => {
        // handled by parent (step switch); no-op here
      },
      onServerError: (message) => {
        setError('root.serverError', { message });
      },
    });
  });

  return (
    <form onSubmit={submit} noValidate className={styles.form}>
      <section aria-labelledby="sum-personal" className={styles.summary}>
        <h3 id="sum-personal">Dane osobowe</h3>
        <dl>
          <div>
            <dt>Imię i nazwisko</dt>
            <dd>
              {step1.firstName} {step1.lastName}
            </dd>
          </div>
          <div>
            <dt>E-mail</dt>
            <dd>{step1.email}</dd>
          </div>
        </dl>
      </section>

      <section aria-labelledby="sum-prefs" className={styles.summary}>
        <h3 id="sum-prefs">Preferencje</h3>
        <dl>
          <div>
            <dt>Kategorie</dt>
            <dd>
              {step2.categories.length
                ? step2.categories
                    .map((c) => categoryLabel(c.value))
                    .join(', ')
                : '—'}
            </dd>
          </div>
          <div>
            <dt>Powiadomienia</dt>
            <dd>
              {[
                step2.notifications.email ? 'e-mail' : null,
                step2.notifications.push ? 'push' : null,
              ]
                .filter(Boolean)
                .join(', ') || 'wyłączone'}
            </dd>
          </div>
          <div>
            <dt>Newsletter</dt>
            <dd>{step2.newsletter ? 'tak' : 'nie'}</dd>
          </div>
        </dl>
      </section>

      <div className={styles.checkRow}>
        <input
          type="checkbox"
          id="rodo"
          aria-required="true"
          aria-invalid={!!errors.rodo}
          aria-describedby={errors.rodo ? 'rodo-err' : undefined}
          {...register('rodo')}
        />
        <label htmlFor="rodo">
          Wyrażam zgodę na przetwarzanie moich danych osobowych zgodnie z
          polityką RODO. *
        </label>
      </div>
      {errors.rodo && (
        <span id="rodo-err" role="alert" className={styles.error}>
          {errors.rodo.message}
        </span>
      )}

      {rootErr && (
        <div role="alert" className={styles.serverError}>
          {rootErr}
        </div>
      )}

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.secondary}
          onClick={onBack}
          disabled={isSubmitting}
        >
          Wstecz
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className={styles.primary}
        >
          {isSubmitting ? 'Wysyłanie…' : 'Zarejestruj się'}
        </button>
      </div>
    </form>
  );
}
