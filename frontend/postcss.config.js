const reload = require('require-nocache')(module);

const cssVarsFiles = [
  './src/Styles/Variables/dimensions',
  './src/Styles/Variables/fonts',
  './src/Styles/Variables/animations',
  './src/Styles/Variables/zIndexes'
].map(require.resolve);

const mixinsFiles = [
  'frontend/src/Styles/Mixins/cover.module.css',
  'frontend/src/Styles/Mixins/linkOverlay.module.css',
  'frontend/src/Styles/Mixins/scroller.module.css',
  'frontend/src/Styles/Mixins/truncate.module.css'
];

module.exports = {
  plugins: {
    autoprefixer: {},
    'postcss-mixins': {
      mixinsFiles
    },
    'postcss-simple-vars': {
      variables: () =>
        cssVarsFiles.reduce((acc, vars) => {
          return Object.assign(acc, reload(vars));
        }, {})
    },
    'postcss-color-function': {},
    'postcss-nested': {}
  }
};
