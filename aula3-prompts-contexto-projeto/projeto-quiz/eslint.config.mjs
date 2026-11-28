const globals = { console: 'readonly', process: 'readonly', URL: 'readonly' };

export default [
  { ignores: ['dist/**'] },
  {
    files: ['**/*.{js,mjs}'],
    languageOptions: { globals },
    rules: {
      eqeqeq: 'error',
      'no-undef': 'error',
      'no-unreachable': 'error',
      'no-unused-vars': 'error',
    },
  },
  {
    files: ['src/**/*.js', 'tests/**/*.js'],
    languageOptions: { sourceType: 'commonjs', globals: { __dirname: 'readonly' } },
  },
];
