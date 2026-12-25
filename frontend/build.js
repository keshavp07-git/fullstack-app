// A tiny "build step": writes dist/index.html with the build time added
const fs = require('fs');

const html = fs.readFileSync('index.html', 'utf8')
  .replace('</body>', `  <p>Built at ${new Date().toISOString()}</p>\n</body>`);

fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/index.html', html);
