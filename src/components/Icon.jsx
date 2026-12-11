// Renders a Google Fonts Material Symbols icon by name.
function Icon({ name, filled = false, className = '' }) {
  return (
    <span
      className={`material-symbols-rounded ${filled ? 'filled' : ''} ${className}`.trim()}
      aria-hidden="true"
    >
      {name}
    </span>
  );
}

export default Icon;
