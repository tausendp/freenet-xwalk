/* eslint-disable */
/* global WebImporter */

export default function parse(element, { document }) {
  const scope = element.children.length > 0 ? element : (element.closest('section') || element.parentElement || document.body);

  // --- Extract heading ---
  let headingText = '';
  const headlineEl = scope.querySelector('ui-components-headline p');
  if (headlineEl && headlineEl.textContent.trim()) {
    headingText = headlineEl.textContent.trim();
  } else {
    const allPs = scope.querySelectorAll('p');
    for (const p of allPs) {
      const text = p.textContent.trim();
      if (text.length > 5 && text.length < 50) {
        headingText = text;
        break;
      }
    }
  }

  // --- Extract description ---
  let descText = '';
  const allPs = scope.querySelectorAll('p');
  for (const p of allPs) {
    const text = p.textContent.trim();
    if (text.length > 20 && text !== headingText) {
      descText = text;
      break;
    }
  }

  // --- Extract CTA link ---
  const ctaLink = scope.querySelector('a[href]');

  // --- Extract background image ---
  let bgImgSrc = '';
  const bgDiv = scope.querySelector('.header-background')
    || scope.querySelector('div[class*="absolute"][class*="bg-cover"]');
  if (bgDiv && typeof window !== 'undefined') {
    try {
      const computed = window.getComputedStyle(bgDiv);
      const bgImage = computed.backgroundImage || '';
      const urlMatch = bgImage.match(/url\(["']?(https?:\/\/[^"')]+)["']?\)/);
      if (urlMatch) bgImgSrc = urlMatch[1];
    } catch (e) { /* ignore */ }
  }
  if (!bgImgSrc && bgDiv) {
    const inlineStyle = bgDiv.getAttribute('style') || '';
    const bgMatch = inlineStyle.match(/background-image:\s*url\(["']?([^"')]+)["']?\)/);
    if (bgMatch) bgImgSrc = bgMatch[1];
  }
  if (!bgImgSrc) {
    const img = scope.querySelector('img[src*="ctfassets"], img[src*=".jpg"], img[src*=".png"]');
    if (img) bgImgSrc = img.getAttribute('src') || img.src;
  }

  // --- Build cells: 1 row, 2 columns ---
  const textCell = [];
  if (headingText) {
    const h2 = document.createElement('h2');
    h2.textContent = headingText;
    textCell.push(h2);
  }
  if (descText) {
    const p = document.createElement('p');
    p.textContent = descText;
    textCell.push(p);
  }
  if (ctaLink) {
    const a = document.createElement('a');
    a.href = ctaLink.getAttribute('href') || ctaLink.href;
    a.textContent = ctaLink.textContent.replace(/\s+/g, ' ').trim() || 'Shop finden';
    textCell.push(a);
  }

  const imageCell = [];
  if (bgImgSrc) {
    const img = document.createElement('img');
    img.src = bgImgSrc;
    img.alt = 'freenet Shop';
    imageCell.push(img);
  }

  const cells = [[textCell, imageCell]];
  const block = WebImporter.Blocks.createBlock(document, { name: 'columns-highlight', cells });
  element.replaceWith(block);
}
