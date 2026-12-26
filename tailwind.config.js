const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        page: token('page'),
        panel: token('panel'),
        ink: token('ink'),
        muted: token('muted'),
        danger: token('danger'),
        field: token('field'),
        'field-border': token('field-border'),
        accent: token('accent'),
        'accent-hover': token('accent-hover'),
        'on-accent': token('on-accent'),
        tray: token('tray'),
        'tray-ink': token('tray-ink'),
        'tray-danger': token('tray-danger'),
        item: token('item'),
        'item-done': token('item-done'),
        control: token('control'),
        'control-hover': token('control-hover'),
      },
    },
  },
  plugins: [],
};
