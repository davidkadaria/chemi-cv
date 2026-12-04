// Renders the sample resume of every template to out/, in both languages.
// A quick way to look at a template without opening the site.
// Run: npm run render:sample
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { renderToFile } from '@react-pdf/renderer';
import { sampleResume } from '../src/data/sample';
import { registerFonts } from '../src/pdf/fonts';
import { TEMPLATES, renderTemplate } from '../src/pdf/templates';

async function main() {
  const out = path.join(process.cwd(), 'out');
  mkdirSync(out, { recursive: true });
  registerFonts(path.join(process.cwd(), 'public', 'fonts'));

  for (const template of TEMPLATES) {
    for (const language of ['ka', 'en'] as const) {
      const resume = sampleResume(language);
      resume.meta.template = template.id;
      const file = path.join(out, `${template.id}-${language}.pdf`);
      await renderToFile(renderTemplate(resume), file);
      console.log('rendered', file);
    }
  }
}

main();
