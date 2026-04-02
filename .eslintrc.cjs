const cypressPlugin = require('eslint-plugin-cypress');

module.exports = {
  env: { browser: true, es2021: true },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react-hooks/recommended',
    'prettier',
  ],
  plugins: ['react', 'react-hooks', 'prettier'],
  parserOptions: {
    ecmaFeatures: { jsx: true },
    ecmaVersion: 'latest',
    sourceType: 'module',
  },
  rules: { 'prettier/prettier': 'error', 'react/react-in-jsx-scope': 'off' },
  settings: { react: { version: 'detect' } },
  overrides: [
    {
      files: ['cypress/**/*.js', 'cypress/**/*.ts'],
      plugins: ['cypress'],
      env: {
        'cypress/globals': true,
      },
      extends: ['plugin:cypress/recommended'],
      rules: {
        'no-undef': 'off',
      },
    },
  ],
};
