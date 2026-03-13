const StyleDictionary = require('style-dictionary')

const themes = [
  { name: 'default', selector: ':root, [data-theme="default"]', source: 'tokens/theme-default.json' },
  { name: 'ocean',   selector: '[data-theme="ocean"]',          source: 'tokens/theme-ocean.json' },
  { name: 'forest',  selector: '[data-theme="forest"]',         source: 'tokens/theme-forest.json' },
]

themes.forEach(({ name, selector, source }) => {
  StyleDictionary.extend({
    source: [source],
    platforms: {
      css: {
        transformGroup: 'css',
        buildPath: 'dist/',
        files: [
          {
            destination: `theme-${name}.css`,
            format: 'css/variables',
            options: { selector },
          },
        ],
      },
    },
  }).buildAllPlatforms()
})
