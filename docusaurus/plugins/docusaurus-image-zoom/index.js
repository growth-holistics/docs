// import ExecutionEnvironment from "@docusaurus/ExecutionEnvironment";

module.exports = function (context, options) {
    return {
      name: 'docusaurus-image-zoom',
      injectHtmlTags() {
        return {
          headTags: [],
          postBodyTags: [
            `
<script src="https://unpkg.com/zooming/build/zooming.min.js"></script>

<script>
    // Listen to images after DOM content is fully loaded
    var f = function () {
      setTimeout(function() {
        new Zooming({
          customSize: '100%',
          bgOpacity: 0.95,
          scaleBase: 0.8,
      }).listen('.markdown img');
      }, 200);
      // console.log('state changed');
    };
    document.addEventListener('DOMContentLoaded', f);
    document.addEventListener('popstate', f);
</script>
            `
          ],
        };
      },
    };
  };
  