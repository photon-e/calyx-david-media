export default [
  { ignores: ['dist', 'node_modules'] },
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: { ecmaFeatures: { jsx: true } },
      globals: { document: 'readonly', window: 'readonly', scrollY: 'readonly' },
    },
    rules: {
      'no-unused-vars': ['warn', { varsIgnorePattern: 'React' }],
    },
  },
];
