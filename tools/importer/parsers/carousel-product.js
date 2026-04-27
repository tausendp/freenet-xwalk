/* eslint-disable */
/* global WebImporter */

export default function parse(element, { document }) {
  const scope = element.children.length > 0 ? element : (element.closest('section') || element.parentElement || document.body);
  const cells = [];

  const slides = scope.querySelectorAll('[role="group"]');
  const cardContainers = slides.length > 0
    ? slides
    : scope.querySelectorAll('swiper-slide, ui-components-teaser-product');

  cardContainers.forEach((slide) => {
    const imageFrag = document.createDocumentFragment();
    const productImg = slide.querySelector('img[alt*="Vorderseite"], img[alt*="vorderseite"]');
    if (productImg) {
      const img = document.createElement('img');
      img.src = productImg.getAttribute('src') || productImg.src;
      img.alt = productImg.alt || '';
      imageFrag.appendChild(img);
    } else {
      const allImgs = slide.querySelectorAll('img');
      for (const i of allImgs) {
        const src = i.getAttribute('src') || i.src || '';
        if (src && !src.startsWith('data:') && !src.includes('energieeffizienz') && !src.includes('width=60') && !src.includes('arrow') && !src.includes('check')) {
          const img = document.createElement('img');
          img.src = src;
          img.alt = i.alt || '';
          imageFrag.appendChild(img);
          break;
        }
      }
    }

    const textFrag = document.createDocumentFragment();
    let hasText = false;

    const labelPs = slide.querySelectorAll('p');
    for (const p of labelPs) {
      const cls = p.className || '';
      const text = p.textContent.trim();
      if ((cls.includes('truncate') || cls.includes('text-xs')) && text.length < 20 && text.length > 2) {
        const em = document.createElement('em');
        em.textContent = text;
        textFrag.appendChild(em);
        hasText = true;
        break;
      }
    }

    for (const p of labelPs) {
      const text = p.textContent.trim();
      if (text.length > 5 && text.length < 40 && !text.includes('%') && !text.includes('Mbit') && !text.includes('Laufzeit') && !text.includes('Volumen')) {
        const cls = p.className || '';
        if (!cls.includes('truncate') && !cls.includes('text-xs')) {
          const strong = document.createElement('strong');
          strong.textContent = text;
          textFrag.appendChild(strong);
          hasText = true;
          break;
        }
      }
    }

    const ctaLink = slide.querySelector('a[href]');
    if (ctaLink) {
      const a = document.createElement('a');
      a.href = ctaLink.getAttribute('href') || ctaLink.href;
      a.textContent = ctaLink.textContent.replace(/\s+/g, ' ').trim() || 'Details';
      textFrag.appendChild(a);
      hasText = true;
    }

    if (hasText || imageFrag.querySelector('img')) {
      cells.push([imageFrag, textFrag]);
    }
  });

  if (cells.length === 0) {
    const imageFrag = document.createDocumentFragment();
    const textFrag = document.createDocumentFragment();
    const anyP = scope.querySelector('p');
    if (anyP) {
      const strong = document.createElement('strong');
      strong.textContent = anyP.textContent.trim();
      textFrag.appendChild(strong);
    }
    cells.push([imageFrag, textFrag]);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'carousel-product', cells });
  element.replaceWith(block);
}
