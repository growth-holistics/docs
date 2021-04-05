
module.exports = function (context, options) {
  return {
    name: 'docusaurus-get-feedback',
    injectHtmlTags() {
      return {
        postBodyTags: [
          `
          <script>
            let openFeedbackForm = function() {
              const pagination_btn = document.getElementsByClassName('margin-vert--lg')[0];
              const feedback_form = pagination_btn?.nextSibling;
              if (!feedback_form) {
                // create p node to write text
                const par = document.createElement("p");
                par.classList.add("feedback-form");
                const text = document.createTextNode("💬 Is this document helpful for you? ")
                par.appendChild(text);

                // create a link to open feedbackform
                const jotformLink = document.createElement('a');
                const linkText = document.createTextNode("Share your feedback");
                const w = "javascript:void(window.open('https://form.jotform.com/203208444780049?url=' + window.location.href, 'blank', 'scrollbars=yes, toolbar=no, width=700, height=778'))";
                jotformLink.href = w;

                // append form to p node and add to every page
                jotformLink.appendChild(linkText);
                par.appendChild(jotformLink);
                const text2 = document.createTextNode(" to help us improve.")
                par.appendChild(text2);

                pagination_btn.parentNode.appendChild(par)
              }
            }
            document.addEventListener('DOMContentLoaded', function () {
              watchURLChange();
              setTimeout(openFeedbackForm, 100);
            });
            document.addEventListener('popstate', openFeedbackForm);

            let watchURLChange = function() {
              // capture URL change in SPA
              let url = location.href;
              document.body.addEventListener('click', () => {
                requestAnimationFrame( () => {
                  if (url !== location.href) {
                    openFeedbackForm();
                  }
                  url = location.href;
                });
              }, true);
            }
          </script>`
        ],
      };
    },
  };
};
