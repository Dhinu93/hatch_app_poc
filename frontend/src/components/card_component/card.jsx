export default function Card() {
  return (
    <div
      style={{ backgroundColor: 'var(--card-bg)', color: 'var(--card-text)', borderColor: 'var(--card-border)' }}
      className="
        max-w-sm 
        rounded-2xl 
        p-6 
        shadow-xl
        border
        transition-all duration-300
      "
    >
      <h2 className="text-xl font-semibold mb-2">Theme Aware Card</h2>
      <p>
        This card automatically adapts to light and dark mode using
        Tailwind’s global dark class.
      </p>
    </div>
  );
}