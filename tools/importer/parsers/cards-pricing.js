/* eslint-disable */
/* global WebImporter */

export default function parse(element, { document }) {
  const scope = element.children.length > 0 ? element : (element.closest('section') || element.parentElement || document.body);
  const cells = [];

  const slides = scope.querySelectorAll('[role="group"]');
  const cardContainers = slides.length > 0
    ? slides
    : scope.querySelectorAll('swiper-slide, ui-components-teaser-product');

  cardContainers.forEach((card) => {
    const imageFrag = document.createDocumentFragment();
    const carrierImg = card.querySelector('img[src*="vodafone"], img[src*="telekom"], img[src*="o2"], img[alt*="check"]');
    if (carrierImg && carrierImg.src && !carrierImg.src.startsWith('data:')) {
      const img = document.createElement('img');
      img.src = carrierImg.getAttribute('src') || carrierImg.src;
      img.alt = carrierImg.alt || '';
      imageFrag.appendChild(img);
    }

    const textFrag = document.createDocumentFragment();
    let hasText = false;

    const promoPs = card.querySelectorAll('p');
    for (const p of promoPs) {
      const cls = p.className || '';
      if ((cls.includes('truncate') || cls.includes('text-xs') || cls.includes('text-[12px]')) && p.textContent.trim().length < 25 && p.textContent.trim().length > 3) {
        const promoText = p.textContent.trim();
        if (promoText.includes('%') || promoText.includes('Ersparnis') || promoText.includes('Neuheit') || promoText.includes('Highlight')) {
          const em = document.createElement('em');
          em.textContent = promoText;
          textFrag.appendChild(em);
          hasText = true;
          break;
        }
      }
    }

    const headerP = card.querySelector('.teaser-header > p') || card.querySelector('p[class*="font-bold"], p[class*="font-extrabold"]');
    if (headerP) {
      const titleText = headerP.textContent.trim();
      if (titleText && titleText.length > 3) {
        const strong = document.createElement('strong');
        strong.textContent = titleText;
        textFrag.appendChild(strong);
        hasText = true;
      }
    } else {
      for (const p of promoPs) {
        const text = p.textContent.trim();
        if (text.length > 5 && text.length < 40 && !text.includes('%') && !text.includes('Ersparnis')) {
          const strong = document.createElement('strong');
          strong.textContent = text;
          textFrag.appendChild(strong);
          hasText = true;
          break;
        }
      }
    }

    const featureItems = card.querySelectorAll('[role="listitem"] p, li p');
    if (featureItems.length > 0) {
      const ul = document.createElement('ul');
      featureItems.forEach((fi) => {
        const featureText = fi.textContent.trim();
        if (featureText && featureText.length > 2) {
          const li = document.createElement('li');
          li.textContent = featureText;
          ul.appendChild(li);
        }
      });
      if (ul.children.length > 0) {
        textFrag.appendChild(ul);
        hasText = true;
      }
    }

    const priceArea = card.querySelector('ui-components-price-information, .price-information, [class*="price"]');
    if (priceArea) {
      const priceText = priceArea.textContent.replace(/\s+/g, ' ').trim();
      if (priceText) {
        const p = document.createElement('p');
        p.textContent = priceText;
        textFrag.appendChild(p);
        hasText = true;
      }
    }

    const ctaLink = card.querySelector('a[href]');
    if (ctaLink) {
      const a = document.createElement('a');
      a.href = ctaLink.getAttribute('href') || ctaLink.href;
      a.textContent = ctaLink.textContent.replace(/\s+/g, ' ').trim() || 'Zu den Tarifdetails';
      textFrag.appendChild(a);
      hasText = true;
    }

    if (hasText) {
      cells.push([imageFrag, textFrag]);
    }
  });

  if (cells.length === 0) {
    const fallbackText = document.createDocumentFragment();
    const p = document.createElement('p');
    p.textContent = scope.textContent.replace(/\s+/g, ' ').trim().substring(0, 200);
    fallbackText.appendChild(p);
    cells.push([document.createDocumentFragment(), fallbackText]);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-pricing', cells });
  element.replaceWith(block);
}
