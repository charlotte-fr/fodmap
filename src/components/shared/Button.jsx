export function Button({
  variant = 'primary',
  size = '',
  onClick,
  disabled = false,
  type = 'button',
  className = '',
  children,
}) {
  const sizeClass = size ? `btn--${size}` : '';
  return (
    <button
      type={type}
      className={`btn btn--${variant} ${sizeClass} ${className}`.trim()}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
