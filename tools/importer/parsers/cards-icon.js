/* eslint-disable */
/* global WebImporter */

export default function parse(element, { document }) {
  const scope = element.children.length > 0 ? element : (element.closest('section') || element.parentElement || document.body);
  const cells = [];

  const workflowCards = scope.querySelectorAll('requirement-entry-workflow');
  const cardButtons = scope.querySelectorAll('button[class*="cursor-pointer"]');

  if (workflowCards.length > 0) {
    workflowCards.forEach((card) => {
      const icon = card.querySelector('img');
      const paragraphs = card.querySelectorAll('p');
      const title = paragraphs.length > 0 ? paragraphs[0] : null;
      const desc = paragraphs.length > 1 ? paragraphs[1] : null;

      const imageCell = document.createDocumentFragment();
      if (icon) imageCell.appendChild(icon);

      const textCell = document.createDocumentFragment();
      if (title) {
        const strong = document.createElement('strong');
        strong.textContent = title.textContent.trim();
        textCell.appendChild(strong);
      }
      if (desc) {
        textCell.appendChild(document.createElement('br'));
        const span = document.createElement('span');
        span.textContent = desc.textContent.trim();
        textCell.appendChild(span);
      }
      cells.push([imageCell, textCell]);
    });

    const bottomLink = scope.querySelector('requirement-bottom-link');
    if (bottomLink) {
      const icon = bottomLink.querySelector('img');
      const paragraphs = bottomLink.querySelectorAll('p');
      const title = paragraphs.length > 0 ? paragraphs[0] : null;
      const desc = paragraphs.length > 1 ? paragraphs[1] : null;

      const imageCell = document.createDocumentFragment();
      if (icon) imageCell.appendChild(icon);

      const textCell = document.createDocumentFragment();
      if (title) {
        const strong = document.createElement('strong');
        strong.textContent = title.textContent.trim();
        textCell.appendChild(strong);
      }
      if (desc) {
        textCell.appendChild(document.createElement('br'));
        const span = document.createElement('span');
        span.textContent = desc.textContent.trim();
        textCell.appendChild(span);
      }
      cells.push([imageCell, textCell]);
    }
  } else if (cardButtons.length > 0) {
    cardButtons.forEach((btn) => {
      const btnText = btn.textContent.replace(/\s+/g, ' ').trim();
      if (btnText.length < 5) return;

      const icon = btn.querySelector('img[alt*="Icon"], img[alt*="Kunde"], img[src*="icon"], img[src*="ctfassets"]');
      const paragraphs = btn.querySelectorAll('p');
      let title = null;
      let desc = null;

      for (const p of paragraphs) {
        const text = p.textContent.trim();
        if (!text) continue;
        if (!title) { title = text; } else if (!desc) { desc = text; }
      }

      if (!title) return;

      const imageCell = document.createDocumentFragment();
      if (icon) {
        const img = document.createElement('img');
        img.src = icon.getAttribute('src') || icon.src;
        img.alt = icon.alt || '';
        imageCell.appendChild(img);
      }

      const textCell = document.createDocumentFragment();
      const strong = document.createElement('strong');
      strong.textContent = title;
      textCell.appendChild(strong);
      if (desc) {
        textCell.appendChild(document.createElement('br'));
        const span = document.createElement('span');
        span.textContent = desc;
        textCell.appendChild(span);
      }
      cells.push([imageCell, textCell]);
    });
  }

  if (cells.length === 0) {
    const textCell = document.createDocumentFragment();
    const p = document.createElement('p');
    p.textContent = scope.textContent.replace(/\s+/g, ' ').trim().substring(0, 200);
    textCell.appendChild(p);
    cells.push([document.createDocumentFragment(), textCell]);
  }

  const block = WebImporter.Blocks.createBlock(document, { name: 'cards-icon', cells });
  element.replaceWith(block);
}
