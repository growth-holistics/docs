module.exports = function (context, options) {
  return {
    name: 'docusaurus-image-zoom',
    injectHtmlTags() {
      return {
        headTags: ['<script src="https://unpkg.com/zooming/build/zooming.min.js"></script>'],
      };
    },
    getClientModules () {
      return [
        require.resolve('./initImageZoom.ts'),
      ];
    },
  };
};
