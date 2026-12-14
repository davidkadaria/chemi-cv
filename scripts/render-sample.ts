// Renders the sample resume of every template to out/, in both languages.
// A quick way to look at a template without opening the site.
// Run: npm run render:sample
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import { renderToFile } from '@react-pdf/renderer';
import { sampleResume } from '../src/data/sample';
import { registerFonts } from '../src/pdf/fonts';
import { TEMPLATE_IDS, renderTemplate } from '../src/pdf/templates';

async function main() {
  const out = path.join(process.cwd(), 'out');
  mkdirSync(out, { recursive: true });
  registerFonts(path.join(process.cwd(), 'public', 'fonts'));

  for (const template of TEMPLATE_IDS) {
    for (const language of ['ka', 'en'] as const) {
      const resume = sampleResume(language);
      resume.meta.template = template;
      resume.personal.photo = path.join(
        process.cwd(),
        'public',
        'sample-photo.png',
      );
      const file = path.join(out, `${template}-${language}.pdf`);
      await renderToFile(renderTemplate(resume), file);
      console.log('rendered', file);
    }
  }
}

main();
