/* eslint-disable */
/* global WebImporter */

export default function parse(element, { document }) {
  // Web components may be empty shells — query the parent section instead
  const scope = element.children.length > 0 ? element : (element.closest('section') || element.parentElement || document.body);
  const cells = [];

  // --- Row 1: Image ---
  let imageSrc = '';
  let imageAlt = '';

  const stageContainer = scope.querySelector('.stage-container');
  if (stageContainer && typeof window !== 'undefined') {
    try {
      const bgImage = window.getComputedStyle(stageContainer).backgroundImage || '';
      const urlMatch = bgImage.match(/url\(["']?(https?:\/\/[^"')]+)["']?\)/);
      if (urlMatch) {
        imageSrc = urlMatch[1];
        imageAlt = 'Samsung Galaxy A57';
      }
    } catch (e) { /* ignore */ }
  }
  if (!imageSrc) {
    const fallbackImg = scope.querySelector('img[src*="ctfassets"][src*=".jpg"]');
    if (fallbackImg) {
      imageSrc = fallbackImg.getAttribute('src') || fallbackImg.src || '';
      imageAlt = fallbackImg.alt || '';
    }
  }

  const imageDiv = document.createElement('div');
  if (imageSrc) {
    const img = document.createElement('img');
    img.src = imageSrc;
    img.alt = imageAlt;
    imageDiv.appendChild(img);
  }
  cells.push([imageDiv]);

  // --- Row 2: Text (richtext) ---
  const textContainer = document.createElement('div');

  // Badge label (e.g. "Neuheit")
  const badgePs = scope.querySelectorAll('p');
  for (const p of badgePs) {
    const cls = p.className || '';
    if (cls.includes('truncate') && p.textContent.trim().length < 20) {
      const para = document.createElement('p');
      para.textContent = p.textContent.trim();
      textContainer.appendChild(para);
      break;
    }
  }

  // Heading — leaf div with font-extrabold
  const allDivs = scope.querySelectorAll('div');
  for (const d of allDivs) {
    if (d.children.length === 0 && d.textContent.trim().length > 15) {
      const cls = d.className || '';
      if (cls.includes('font-extrabold') && !d.closest('ui-components-badge-text-combo, ui-components-price-element')) {
        const h1 = document.createElement('h1');
        h1.textContent = d.textContent.trim();
        textContainer.appendChild(h1);
        break;
      }
    }
  }

  // Subheading — leaf div with font-semibold
  for (const d of allDivs) {
    if (d.children.length === 0 && d.textContent.trim().length > 20) {
      const cls = d.className || '';
      if (cls.includes('font-semibold') && !d.closest('.double-price-display, ui-components-price-information, ui-components-badge-text-combo')) {
        const h2 = document.createElement('h2');
        h2.textContent = d.textContent.trim();
        textContainer.appendChild(h2);
        break;
      }
    }
  }

  // Badge circle text
  const badgeCombo = scope.querySelector('ui-components-badge-text-combo');
  if (badgeCombo) {
    const badgeText = badgeCombo.textContent.replace(/\s+/g, ' ').trim();
    if (badgeText) {
      const p = document.createElement('p');
      const strong = document.createElement('strong');
      strong.textContent = badgeText;
      p.appendChild(strong);
      textContainer.appendChild(p);
    }
  }

  // Price display
  const priceDisplay = scope.querySelector('.double-price-display, ui-components-double-price-display');
  if (priceDisplay) {
    const priceText = priceDisplay.textContent.replace(/\s+/g, ' ').trim();
    if (priceText) {
      const p = document.createElement('p');
      p.textContent = priceText;
      textContainer.appendChild(p);
    }
  }

  // Disclaimer
  const disclaimer = scope.querySelector('ui-components-disclaimer');
  if (disclaimer) {
    const disclaimerText = disclaimer.textContent.replace(/\s+/g, ' ').trim();
    if (disclaimerText) {
      const p = document.createElement('p');
      const em = document.createElement('em');
      em.textContent = disclaimerText;
      p.appendChild(em);
      textContainer.appendChild(p);
    }
  }

  // CTA link
  const ctaLink = scope.querySelector('a[href]');
  if (ctaLink) {
    const a = document.createElement('a');
    a.href = ctaLink.getAttribute('href') || ctaLink.href;
    a.textContent = ctaLink.textContent.replace(/\s+/g, ' ').trim() || 'Zum Angebot';
    const p = document.createElement('p');
    p.appendChild(a);
    textContainer.appendChild(p);
  }

  cells.push([textContainer]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'hero-product', cells });
  element.replaceWith(block);
}
