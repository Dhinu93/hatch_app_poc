export default function Tile({ title, value }) {
    return (
        <div
            style={{ backgroundColor: 'var(--card-bg)', color: 'var(--card-text)', borderColor: 'var(--card-border)' }}
            className="
        flex flex-col items-start justify-between
        p-5
        rounded-xl
        shadow-2xl
        border
        h-28
        w-full
        transition-all duration-300
        hover:translate-y-[-2px]
      "
        >
            <span className="text-[10px] font-bold tracking-[0.2em] opacity-50 uppercase">
                {title}
            </span>
            <span className="text-4xl font-bold leading-none">
                {value}
            </span>
        </div>
    );
}
