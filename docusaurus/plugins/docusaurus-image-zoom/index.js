module.exports = function (context, options) {
  return {
    name: 'docusaurus-image-zoom',
    injectHtmlTags() {
      return {
        headTags: ['<script src="https://cdn.jsdelivr.net/npm/zooming@2.1.1/build/zooming.min.js"></script>'],
      };
    },
    getClientModules () {
      return [
        require.resolve('./initImageZoom.ts'),
      ];
    },
  };
};
