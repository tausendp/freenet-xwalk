/* eslint-disable */
/* global WebImporter */

import heroProductParser from './parsers/hero-product.js';
import cardsPricingParser from './parsers/cards-pricing.js';
import carouselProductParser from './parsers/carousel-product.js';
import heroPromoParser from './parsers/hero-promo.js';
import cardsIconParser from './parsers/cards-icon.js';
import columnsHighlightParser from './parsers/columns-highlight.js';

import freenetCleanupTransformer from './transformers/freenet-cleanup.js';
import freenetSectionsTransformer from './transformers/freenet-sections.js';

const parsers = {
  'hero-product': heroProductParser,
  'cards-pricing': cardsPricingParser,
  'carousel-product': carouselProductParser,
  'hero-promo': heroPromoParser,
  'cards-icon': cardsIconParser,
  'columns-highlight': columnsHighlightParser,
};

const PAGE_TEMPLATE = {
  name: 'homepage',
  description: 'freenet.de homepage - main landing page with news, services, and promotional content',
  urls: [
    'https://freenet.de'
  ],
  blocks: [
    {
      name: 'hero-product',
      instances: ['section.js-startseite-nk-buhne-basic ecom-stage-basic']
    },
    {
      name: 'cards-pricing',
      instances: ['section.js-startseite-nk-sim-only-teaser ecom-teaser-slider']
    },
    {
      name: 'carousel-product',
      instances: ['section.js-startseite-nk-bundle-teaser ecom-teaser-slider']
    },
    {
      name: 'hero-promo',
      instances: ['section.js-startseite-nk-generisch-waipu-tv ecom-info-box']
    },
    {
      name: 'cards-icon',
      instances: ['section.js-startseite-nk-bedarfskomponente ecom-requirement']
    },
    {
      name: 'columns-highlight',
      instances: ['section.js-startseite-nk-shopfinder ecom-category']
    }
  ],
  sections: [
    {
      id: 'section-1',
      name: 'Hero Stage',
      selector: 'section.js-startseite-nk-buhne-basic',
      style: null,
      blocks: ['hero-product'],
      defaultContent: []
    },
    {
      id: 'section-2',
      name: 'Tariff Selection',
      selector: 'section.js-startseite-nk-sim-only-teaser',
      style: null,
      blocks: ['cards-pricing'],
      defaultContent: ['section.js-startseite-nk-sim-only-teaser .ecom-fnm-text-center']
    },
    {
      id: 'section-3',
      name: 'Devices with Tariff',
      selector: 'section.js-startseite-nk-bundle-teaser',
      style: null,
      blocks: ['carousel-product'],
      defaultContent: ['section.js-startseite-nk-bundle-teaser .ecom-fnm-text-center']
    },
    {
      id: 'section-4',
      name: 'TV Streaming Promo',
      selector: 'section.js-startseite-nk-generisch-waipu-tv',
      style: 'dark',
      blocks: ['hero-promo'],
      defaultContent: []
    },
    {
      id: 'section-5',
      name: 'Search / Needs Component',
      selector: 'section.js-startseite-nk-bedarfskomponente',
      style: null,
      blocks: ['cards-icon'],
      defaultContent: ['section.js-startseite-nk-bedarfskomponente .ecom-fnm-text-center']
    },
    {
      id: 'section-6',
      name: 'Shop Finder',
      selector: 'section.js-startseite-nk-shopfinder',
      style: 'accent',
      blocks: ['columns-highlight'],
      defaultContent: []
    }
  ]
};

const transformers = [
  freenetCleanupTransformer,
  ...(PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [freenetSectionsTransformer] : []),
];

function executeTransformers(hookName, element, payload) {
  const enhancedPayload = {
    ...payload,
    template: PAGE_TEMPLATE,
  };

  transformers.forEach((transformerFn) => {
    try {
      transformerFn.call(null, hookName, element, enhancedPayload);
    } catch (e) {
      console.error(`Transformer failed at ${hookName}:`, e);
    }
  });
}

function findBlocksOnPage(document, template) {
  const pageBlocks = [];

  template.blocks.forEach((blockDef) => {
    blockDef.instances.forEach((selector) => {
      const elements = document.querySelectorAll(selector);
      if (elements.length === 0) {
        console.warn(`Block "${blockDef.name}" selector not found: ${selector}`);
      }
      elements.forEach((element) => {
        pageBlocks.push({
          name: blockDef.name,
          selector,
          element,
          section: blockDef.section || null,
        });
      });
    });
  });

  console.log(`Found ${pageBlocks.length} block instances on page`);
  return pageBlocks;
}

export default {
  transform: (payload) => {
    const { document, url, params } = payload;

    const main = document.body;

    executeTransformers('beforeTransform', main, payload);

    const pageBlocks = findBlocksOnPage(document, PAGE_TEMPLATE);

    pageBlocks.forEach((block) => {
      const parser = parsers[block.name];
      if (parser) {
        try {
          parser(block.element, { document, url, params });
        } catch (e) {
          console.error(`Failed to parse ${block.name} (${block.selector}):`, e);
        }
      } else {
        console.warn(`No parser found for block: ${block.name}`);
      }
    });

    executeTransformers('afterTransform', main, payload);

    const hr = document.createElement('hr');
    main.appendChild(hr);
    WebImporter.rules.createMetadata(main, document);
    WebImporter.rules.transformBackgroundImages(main, document);
    WebImporter.rules.adjustImageUrls(main, url, params.originalURL);

    const path = WebImporter.FileUtils.sanitizePath(
      new URL(params.originalURL).pathname.replace(/\/$/, '').replace(/\.html$/, '') || '/index'
    );

    return [{
      element: main,
      path,
      report: {
        title: document.title,
        template: PAGE_TEMPLATE.name,
        blocks: pageBlocks.map((b) => b.name),
      },
    }];
  },
};
