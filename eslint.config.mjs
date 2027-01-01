import next from 'eslint-config-next/core-web-vitals'
import typescript from 'eslint-config-next/typescript'

export default [
  ...next, ...typescript,
  {
    files: ['src/components/{3d,ui,fallback}/**/*', 'src/{App,main}.tsx','src/hooks/useKeyboardNavigation.ts','src/{store,utils}/**/*'],
    rules: {
      '@next/next/no-img-element': 'off',
      'react-hooks/immutability': 'off',
      'react-hooks/purity': 'off',
      'react-hooks/refs': 'off',
      'react-hooks/set-state-in-effect': 'off',
    }
  },
]
