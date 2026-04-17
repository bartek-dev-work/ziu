import { Controller, useFieldArray, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  AVAILABLE_CATEGORIES,
  step2Schema,
  Step2Data,
} from './schemas';
import styles from './registration.module.css';

type Props = {
  defaultValues?: Partial<Step2Data>;
  onBack: (partial: Step2Data) => void;
  onComplete: (data: Step2Data) => void;
};

export function Step2({ defaultValues, onBack, onComplete }: Props) {
  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    getValues,
  } = useForm<Step2Data>({
    resolver: zodResolver(step2Schema),
    mode: 'onBlur',
    reValidateMode: 'onChange',
    defaultValues: {
      categories: [],
      notifications: { email: false, push: false },
      newsletter: false,
      ...defaultValues,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'categories',
  });

  const isCategorySelected = (id: string) =>
    fields.some((f) => (f as unknown as { value: string }).value === id);

  const toggleCategory = (id: string) => {
    const idx = fields.findIndex(
      (f) => (f as unknown as { value: string }).value === id,
    );
    if (idx >= 0) {
      remove(idx);
    } else {
      append({ value: id });
    }
  };

  const onSubmit = handleSubmit((data) => onComplete(data));

  return (
    <form onSubmit={onSubmit} noValidate className={styles.form}>
      <fieldset className={styles.fieldset}>
        <legend>Kategorie zainteresowań *</legend>
        <p className={styles.hint}>Wybierz co najmniej jedną kategorię.</p>
        <div
          role="group"
          aria-labelledby="categories-label"
          aria-describedby={errors.categories ? 'categories-err' : undefined}
          aria-invalid={!!errors.categories}
          className={styles.chipGroup}
        >
          {AVAILABLE_CATEGORIES.map((cat) => {
            const selected = isCategorySelected(cat.id);
            return (
              <label
                key={cat.id}
                className={`${styles.chip} ${selected ? styles.chipSelected : ''}`}
              >
                <input
                  type="checkbox"
                  checked={selected}
                  onChange={() => toggleCategory(cat.id)}
                  aria-label={`Kategoria ${cat.label}`}
                />
                <span>{cat.label}</span>
              </label>
            );
          })}
        </div>
        {errors.categories && (
          <span id="categories-err" role="alert" className={styles.error}>
            {errors.categories.message ||
              (errors.categories as { root?: { message?: string } }).root
                ?.message ||
              'Wybierz co najmniej jedną kategorię'}
          </span>
        )}
      </fieldset>

      <fieldset className={styles.fieldset}>
        <legend>Powiadomienia</legend>

        <div className={styles.checkRow}>
          <Controller
            name="notifications.email"
            control={control}
            render={({ field }) => (
              <input
                type="checkbox"
                id="notif-email"
                aria-label="Powiadomienia e-mail"
                checked={!!field.value}
                onChange={(e) => field.onChange(e.target.checked)}
              />
            )}
          />
          <label htmlFor="notif-email">Powiadomienia e-mail</label>
        </div>

        <div className={styles.checkRow}>
          <Controller
            name="notifications.push"
            control={control}
            render={({ field }) => (
              <input
                type="checkbox"
                id="notif-push"
                aria-label="Powiadomienia push"
                checked={!!field.value}
                onChange={(e) => field.onChange(e.target.checked)}
              />
            )}
          />
          <label htmlFor="notif-push">Powiadomienia push</label>
        </div>

        <div className={styles.checkRow}>
          <input
            type="checkbox"
            id="newsletter"
            {...register('newsletter')}
          />
          <label htmlFor="newsletter">
            Chcę otrzymywać newsletter (opcjonalnie)
          </label>
        </div>
      </fieldset>

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.secondary}
          onClick={() => onBack(getValues())}
        >
          Wstecz
        </button>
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
