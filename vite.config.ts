import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      {
        name: 'copy-root-seo-files',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          for (const crawlFile of ['robots.txt', 'sitemap.xml', 'llms.txt']) {
            const srcFile = path.resolve(__dirname, crawlFile);
            const destFile = path.resolve(distDir, crawlFile);
            if (fs.existsSync(distDir) && fs.existsSync(srcFile)) {
              fs.copyFileSync(srcFile, destFile);
            }
          }
        },
      },
      {
        name: 'serve-root-seo-files',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            if (
              req.url === '/robots.txt' ||
              req.url === '/sitemap.xml' ||
              req.url === '/llms.txt'
            ) {
              const filePath = path.resolve(__dirname, req.url.slice(1));
              if (fs.existsSync(filePath)) {
                res.setHeader(
                  'Content-Type',
                  req.url.endsWith('.xml')
                    ? 'application/xml; charset=utf-8'
                    : 'text/plain; charset=utf-8',
                );
                res.end(fs.readFileSync(filePath, 'utf-8'));
                return;
              }
            }
            next();
          });
        },
      },
    ],
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
