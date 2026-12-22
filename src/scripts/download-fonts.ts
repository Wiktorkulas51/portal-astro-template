import fs from 'node:fs';
import path from 'node:path';

const CSS_FILE = path.join(process.cwd(), 'src/styles/fonts.css');
const EXPECTED_CSS = '/* Portal: Chivo na nagłówki, Source Sans 3 na treść, z pakietów, bez zapytań do sieci. */\n@import "@fontsource-variable/chivo";\n@import "@fontsource-variable/source-sans-3";\n';

// Fonts are installed with the project so production builds stay deterministic
// and do not depend on a network request or a mutable external stylesheet.
if (!fs.existsSync(CSS_FILE) || fs.readFileSync(CSS_FILE, 'utf8') !== EXPECTED_CSS) {
  fs.writeFileSync(CSS_FILE, EXPECTED_CSS);
}

console.log('Font setup verified: @fontsource-variable/chivo, @fontsource-variable/source-sans-3.');
