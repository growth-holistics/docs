module.exports = function (context, options) {
  let postBodyString = '<script src="https://unpkg.com/zooming/build/zooming.min.js"></script>';

  return {
    name: 'docusaurus-image-zoom',
    injectHtmlTags() {
      return {
        headTags: [],
        postBodyTags: [postBodyString],
      };
    },
    getClientModules () {
      return [
        require.resolve('./initImageZoom.ts'),
      ];
    },
  };
};
