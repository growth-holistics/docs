const path = require('path');

module.exports = function(context, options) {
  return {
    name: 'docusaurus-video-player',
    getThemePath() {
      return path.resolve(__dirname, './theme');
    },
    getClientModules() {
      return [require.resolve('./VideoPlayer')];
    },
  };
}; 