/* eslint-disable */
/* global WebImporter */

export default function parse(element, { document }) {
  const scope = element.children.length > 0 ? element : (element.closest('section') || element.parentElement || document.body);
  const cells = [];

  // --- Row 1: Image ---
  const imageCell = document.createDocumentFragment();
  let imgEl = scope.querySelector('picture img');
  if (!imgEl) imgEl = scope.querySelector('img[alt*="waipu"], img[alt*="TV"]');
  if (!imgEl) {
    const allImgs = scope.querySelectorAll('img');
    for (const img of allImgs) {
      const src = img.getAttribute('src') || img.src || '';
      if (src && !src.startsWith('data:') && !src.includes('arrow') && !src.includes('check')) {
        imgEl = img;
        break;
      }
    }
  }
  if (imgEl) {
    const img = document.createElement('img');
    img.src = imgEl.getAttribute('src') || imgEl.src;
    img.alt = imgEl.alt || '';
    imageCell.appendChild(img);
  }
  cells.push([imageCell]);

  // --- Row 2: Text ---
  const textCell = document.createDocumentFragment();
  const allPs = Array.from(scope.querySelectorAll('p'));

  let headingEl = null;
  let subtitleEl = null;
  let descriptionEl = null;

  for (const p of allPs) {
    const cls = p.className || '';
    const text = p.textContent.trim();
    if (!text) continue;
    if (cls.includes('text-5xl') || cls.includes('text-[40px]') || cls.includes('font-extrabold') || cls.includes('font-bold')) {
      headingEl = p;
    } else if (cls.includes('text-sm') || cls.includes('text-md') || (cls.includes('font-secondary') && text.length < 20)) {
      subtitleEl = p;
    } else if (text.length > 50 && (cls.includes('text-xl') || cls.includes('text-[20px]') || cls.includes('font-medium'))) {
      descriptionEl = p;
    }
  }

  if (!headingEl && !subtitleEl && !descriptionEl) {
    const textPs = allPs.filter((p) => p.textContent.trim().length > 3);
    if (textPs.length >= 3) { subtitleEl = textPs[0]; headingEl = textPs[1]; descriptionEl = textPs[2]; }
    else if (textPs.length === 2) { headingEl = textPs[0]; descriptionEl = textPs[1]; }
    else if (textPs.length === 1) { headingEl = textPs[0]; }
  }

  if (headingEl) {
    const h2 = document.createElement('h2');
    h2.textContent = headingEl.textContent.trim();
    textCell.appendChild(h2);
  }
  if (subtitleEl) {
    const h3 = document.createElement('h3');
    h3.textContent = subtitleEl.textContent.trim();
    textCell.appendChild(h3);
  }
  if (descriptionEl) {
    const p = document.createElement('p');
    p.textContent = descriptionEl.textContent.trim();
    textCell.appendChild(p);
  }

  const ctaLink = scope.querySelector('a[href]');
  if (ctaLink) {
    const a = document.createElement('a');
    a.href = ctaLink.getAttribute('href') || ctaLink.href;
    a.textContent = ctaLink.textContent.replace(/\s+/g, ' ').trim() || 'Zu den Angeboten';
    const p = document.createElement('p');
    p.appendChild(a);
    textCell.appendChild(p);
  }

  cells.push([textCell]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-promo', cells });
  element.replaceWith(block);
}
