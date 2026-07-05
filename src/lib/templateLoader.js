import fs from 'fs';
import path from 'path';

const sharedCssPath = path.join(process.cwd(), 'templates', 'shared.css');
const sharedCss = fs.existsSync(sharedCssPath)
  ? fs.readFileSync(sharedCssPath, 'utf8')
  : '';

export async function getHtmlTemplate(name, lang = 'en') {
  try {
    const langPath = path.join(process.cwd(), 'templates', `${name}-${lang}.html`);
    const htmlPath = lang !== 'en' && fs.existsSync(langPath)
      ? langPath
      : path.join(process.cwd(), 'templates', `${name}.html`);
    const cssPath = path.join(process.cwd(), 'templates', `${name}.css`);

    let html = '';
    let css = sharedCss; // always start with shared styles

    if (fs.existsSync(htmlPath)) {
      html = fs.readFileSync(htmlPath, 'utf8');
    }

    if (fs.existsSync(cssPath)) {
      css += '\n' + fs.readFileSync(cssPath, 'utf8');
    }

    return { html, css };
  } catch (error) {
    console.error('Error loading template:', error);
    return null;
  }
}
