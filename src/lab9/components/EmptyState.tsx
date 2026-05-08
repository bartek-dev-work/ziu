interface Props {
  icon?: string;
  title?: string;
  hint?: string;
}

export function EmptyState({
  icon = '🎬',
  title = 'Nie znaleziono filmów',
  hint = 'Spróbuj zmienić zapytanie wyszukiwania.',
}: Props) {
  return (
    <div className='empty-state'>
      <div className='icon' aria-hidden='true'>{icon}</div>
      <h3 style={{ margin: '0 0 4px' }}>{title}</h3>
      <p style={{ margin: 0 }}>{hint}</p>
    </div>
  );
}
