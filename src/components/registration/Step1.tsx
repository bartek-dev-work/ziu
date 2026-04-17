import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { step1Schema, Step1Data } from './schemas';
import styles from './registration.module.css';

type Props = {
  defaultValues?: Partial<Step1Data>;
  emailServerError?: string | null;
  onComplete: (data: Step1Data) => void;
};

type Strength = 'slabe' | 'srednie' | 'silne';

const getPasswordStrength = (pwd: string): Strength | null => {
  if (!pwd) return null;
  let score = 0;
  if (pwd.length >= 8) score++;
  if (/[A-Z]/.test(pwd)) score++;
  if (/[0-9]/.test(pwd)) score++;
  if (/[^A-Za-z0-9]/.test(pwd)) score++;
  if (pwd.length >= 12) score++;

  if (score <= 2) return 'slabe';
  if (score <= 3) return 'srednie';
  return 'silne';
};

const strengthLabel: Record<Strength, string> = {
  slabe: 'Słabe',
  srednie: 'Średnie',
  silne: 'Silne',
};

export function Step1({ defaultValues, emailServerError, onComplete }: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
    watch,
  } = useForm<Step1Data>({
    resolver: zodResolver(step1Schema),
    mode: 'onBlur',
    reValidateMode: 'onChange',
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      ...defaultValues,
    },
  });

  useEffect(() => {
    if (emailServerError) {
      setError('email', { type: 'server', message: emailServerError });
    }
  }, [emailServerError, setError]);

  const passwordValue = watch('password');
  const strength = getPasswordStrength(passwordValue || '');

  const onSubmit = handleSubmit((data) => onComplete(data));

  return (
    <form onSubmit={onSubmit} noValidate className={styles.form}>
      <p className={styles.legend}>Pola oznaczone * są wymagane.</p>

      <div className={styles.field}>
        <label htmlFor="firstName">Imię *</label>
        <input
          id="firstName"
          type="text"
          autoComplete="given-name"
          aria-required="true"
          aria-invalid={!!errors.firstName}
          aria-describedby={errors.firstName ? 'firstName-err' : undefined}
          {...register('firstName')}
        />
        {errors.firstName && (
          <span id="firstName-err" role="alert" className={styles.error}>
            {errors.firstName.message}
          </span>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="lastName">Nazwisko *</label>
        <input
          id="lastName"
          type="text"
          autoComplete="family-name"
          aria-required="true"
          aria-invalid={!!errors.lastName}
          aria-describedby={errors.lastName ? 'lastName-err' : undefined}
          {...register('lastName')}
        />
        {errors.lastName && (
          <span id="lastName-err" role="alert" className={styles.error}>
            {errors.lastName.message}
          </span>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="email">E-mail *</label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          aria-required="true"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-err' : undefined}
          {...register('email')}
        />
        {errors.email && (
          <span id="email-err" role="alert" className={styles.error}>
            {errors.email.message}
          </span>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="password">Hasło *</label>
        <input
          id="password"
          type="password"
          autoComplete="new-password"
          aria-required="true"
          aria-invalid={!!errors.password}
          aria-describedby={errors.password ? 'pwd-err' : 'pwd-hint'}
          {...register('password')}
        />
        <span id="pwd-hint" aria-live="polite" className={styles.hint}>
          {strength ? (
            <>
              Siła hasła:{' '}
              <strong className={styles[`strength_${strength}`]}>
                {strengthLabel[strength]}
              </strong>
            </>
          ) : (
            'Min. 8 znaków, wielka litera, cyfra.'
          )}
        </span>
        {errors.password && (
          <span id="pwd-err" role="alert" className={styles.error}>
            {errors.password.message}
          </span>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="confirmPassword">Powtórz hasło *</label>
        <input
          id="confirmPassword"
          type="password"
          autoComplete="new-password"
          aria-required="true"
          aria-invalid={!!errors.confirmPassword}
          aria-describedby={
            errors.confirmPassword ? 'confirmPassword-err' : undefined
          }
          {...register('confirmPassword')}
        />
        {errors.confirmPassword && (
          <span id="confirmPassword-err" role="alert" className={styles.error}>
            {errors.confirmPassword.message}
          </span>
        )}
      </div>

      <div className={styles.actions}>
        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className={styles.primary}
        >
          {isSubmitting ? 'Przetwarzanie…' : 'Dalej'}
        </button>
      </div>
    </form>
  );
}
