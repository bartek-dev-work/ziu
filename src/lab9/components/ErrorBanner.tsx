interface Props {
  message: string;
  onRetry?: () => void;
}

export function ErrorBanner({ message, onRetry }: Props) {
  return (
    <div className='error-banner' role='alert'>
      <span aria-hidden='true' style={{ fontSize: 22 }}>⚠️</span>
      <span>
        <strong>Wystąpił błąd:</strong> {message}
      </span>
      {onRetry && <button onClick={onRetry}>Spróbuj ponownie</button>}
    </div>
  );
}
