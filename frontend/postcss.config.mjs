import animations from './src/Styles/Variables/animations.js';
import dimensions from './src/Styles/Variables/dimensions.js';
import fonts from './src/Styles/Variables/fonts.js';
import zIndexes from './src/Styles/Variables/zIndexes.js';

const mixinsFiles = [
  'frontend/src/Styles/Mixins/cover.module.css',
  'frontend/src/Styles/Mixins/linkOverlay.module.css',
  'frontend/src/Styles/Mixins/scroller.module.css',
  'frontend/src/Styles/Mixins/truncate.module.css'
];

export default {
  plugins: {
    autoprefixer: {},
    'postcss-mixins': {
      mixinsFiles
    },
    'postcss-simple-vars': {
      variables: {
        ...dimensions,
        ...fonts,
        ...animations,
        ...zIndexes
      }
    },
    'postcss-color-function': {},
    'postcss-nested': {}
  }
};
