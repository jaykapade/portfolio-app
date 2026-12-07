import studio from '@sanity/eslint-config-studio'

export default [
  {ignores: ['dist/', '.sanity/']},
  ...studio,
  // Config files: Sanity inlines process.env.SANITY_STUDIO_* at build time
  {files: ['sanity.*.js'], languageOptions: {globals: {process: 'readonly'}}},
]
