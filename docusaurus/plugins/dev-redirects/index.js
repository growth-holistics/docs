/**
 * This plugin is used to redirect requests to the correct page when developing locally.  
 * It is not used in production.
 * 
 * To test locally, reload web server upon adding new redirects.
 * 
 * Added by @nvquanghuy on 2025-04-01
 */

const yaml = require('js-yaml');
const fs = require('fs');
const path = require('path');

module.exports = function(context, options) {
  return {
    name: 'docusaurus-dev-redirects',
    configureWebpack(config, isServer, utils) {
      if (process.env.NODE_ENV !== 'development') {
        return {};
      }

      // Load redirects from YAML
      const redirectsPath = path.join(context.siteDir, 'redirects.yml');
      const redirects = yaml.load(fs.readFileSync(redirectsPath, 'utf8')).redirects;

      return {
        devServer: {
          setupMiddlewares: (middlewares, devServer) => {
            // Add redirect middlewares before other middlewares
            redirects.forEach(({src, dst}) => {
              devServer.app.get(src, (req, res) => {
                // Handle both internal and external redirects
                const target = dst.startsWith('http') ? dst : `/${dst.replace(/^\//, '')}`;
                res.redirect(301, target);
              });
            });

            return middlewares;
          }
        }
      };
    },
  };
}; 