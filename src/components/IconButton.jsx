import { forwardRef } from 'react';

const IconButton = forwardRef(function IconButton({ label, icon, ...props }, ref) {
  return (
    <button
      ref={ref}
      type="button"
      aria-label={label}
      title={label}
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-tray-ink/20 bg-control text-sm transition-colors duration-150 hover:bg-control-hover"
      {...props}
    >
      <span aria-hidden="true">{icon}</span>
    </button>
  );
});

export default IconButton;
