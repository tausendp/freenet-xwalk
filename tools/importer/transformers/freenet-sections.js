/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: freenet sections
 * Inserts section breaks (<hr>) and Section Metadata blocks based on template sections.
 * All selectors verified against migration-work/cleaned.html and page-templates.json.
 *
 * Template sections (homepage):
 *   section-1: selector "section.js-startseite-nk-buhne-basic" (no style)
 *   section-2: selector "section.js-startseite-nk-sim-only-teaser" (no style)
 *   section-3: selector "section.js-startseite-nk-bundle-teaser" (no style)
 *   section-4: selector "section.js-startseite-nk-generisch-waipu-tv" (style: dark)
 *   section-5: selector "section.js-startseite-nk-bedarfskomponente" (no style)
 *   section-6: selector "section.js-startseite-nk-shopfinder" (style: accent)
 */
const H = { after: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === H.after) {
    const sections = payload && payload.template && payload.template.sections;
    if (!sections || sections.length < 2) return;

    const document = element.ownerDocument;

    // Process sections in reverse order to avoid shifting DOM positions
    for (let i = sections.length - 1; i >= 0; i--) {
      const section = sections[i];
      const sectionEl = element.querySelector(section.selector);
      if (!sectionEl) continue;

      // Add Section Metadata block after the section element when style is defined
      if (section.style) {
        const metadataBlock = WebImporter.Blocks.createBlock(document, {
          name: 'Section Metadata',
          cells: { style: section.style },
        });
        sectionEl.after(metadataBlock);
      }

      // Insert <hr> before each non-first section to create section breaks
      if (i > 0) {
        const hr = document.createElement('hr');
        sectionEl.before(hr);
      }
    }
  }
}
