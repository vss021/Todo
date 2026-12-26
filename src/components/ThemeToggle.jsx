import { useTheme } from '../hooks/useTheme';

export default function ThemeToggle() {
  const [theme, toggleTheme] = useTheme();

  return (
    <button
      type="button"
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-field-border text-lg transition-colors duration-150 hover:bg-field-border/20"
      onClick={toggleTheme}
    >
      <span aria-hidden="true">{theme === 'dark' ? '☀️' : '🌙'}</span>
    </button>
  );
}
