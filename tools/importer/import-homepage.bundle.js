var CustomImportScript = (() => {
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // tools/importer/import-homepage.js
  var import_homepage_exports = {};
  __export(import_homepage_exports, {
    default: () => import_homepage_default
  });

  // tools/importer/parsers/hero-product.js
  function parse(element, { document }) {
    const scope = element.children.length > 0 ? element : element.closest("section") || element.parentElement || document.body;
    const cells = [];
    let imageSrc = "";
    let imageAlt = "";
    const stageContainer = scope.querySelector(".stage-container");
    if (stageContainer && typeof window !== "undefined") {
      try {
        const bgImage = window.getComputedStyle(stageContainer).backgroundImage || "";
        const urlMatch = bgImage.match(/url\(["']?(https?:\/\/[^"')]+)["']?\)/);
        if (urlMatch) {
          imageSrc = urlMatch[1];
          imageAlt = "Samsung Galaxy A57";
        }
      } catch (e) {
      }
    }
    if (!imageSrc) {
      const fallbackImg = scope.querySelector('img[src*="ctfassets"][src*=".jpg"]');
      if (fallbackImg) {
        imageSrc = fallbackImg.getAttribute("src") || fallbackImg.src || "";
        imageAlt = fallbackImg.alt || "";
      }
    }
    const imageDiv = document.createElement("div");
    if (imageSrc) {
      const img = document.createElement("img");
      img.src = imageSrc;
      img.alt = imageAlt;
      imageDiv.appendChild(img);
    }
    cells.push([imageDiv]);
    const textContainer = document.createElement("div");
    const badgePs = scope.querySelectorAll("p");
    for (const p of badgePs) {
      const cls = p.className || "";
      if (cls.includes("truncate") && p.textContent.trim().length < 20) {
        const para = document.createElement("p");
        para.textContent = p.textContent.trim();
        textContainer.appendChild(para);
        break;
      }
    }
    const allDivs = scope.querySelectorAll("div");
    for (const d of allDivs) {
      if (d.children.length === 0 && d.textContent.trim().length > 15) {
        const cls = d.className || "";
        if (cls.includes("font-extrabold") && !d.closest("ui-components-badge-text-combo, ui-components-price-element")) {
          const h1 = document.createElement("h1");
          h1.textContent = d.textContent.trim();
          textContainer.appendChild(h1);
          break;
        }
      }
    }
    for (const d of allDivs) {
      if (d.children.length === 0 && d.textContent.trim().length > 20) {
        const cls = d.className || "";
        if (cls.includes("font-semibold") && !d.closest(".double-price-display, ui-components-price-information, ui-components-badge-text-combo")) {
          const h2 = document.createElement("h2");
          h2.textContent = d.textContent.trim();
          textContainer.appendChild(h2);
          break;
        }
      }
    }
    const badgeCombo = scope.querySelector("ui-components-badge-text-combo");
    if (badgeCombo) {
      const badgeText = badgeCombo.textContent.replace(/\s+/g, " ").trim();
      if (badgeText) {
        const p = document.createElement("p");
        const strong = document.createElement("strong");
        strong.textContent = badgeText;
        p.appendChild(strong);
        textContainer.appendChild(p);
      }
    }
    const priceDisplay = scope.querySelector(".double-price-display, ui-components-double-price-display");
    if (priceDisplay) {
      const priceText = priceDisplay.textContent.replace(/\s+/g, " ").trim();
      if (priceText) {
        const p = document.createElement("p");
        p.textContent = priceText;
        textContainer.appendChild(p);
      }
    }
    const disclaimer = scope.querySelector("ui-components-disclaimer");
    if (disclaimer) {
      const disclaimerText = disclaimer.textContent.replace(/\s+/g, " ").trim();
      if (disclaimerText) {
        const p = document.createElement("p");
        const em = document.createElement("em");
        em.textContent = disclaimerText;
        p.appendChild(em);
        textContainer.appendChild(p);
      }
    }
    const ctaLink = scope.querySelector("a[href]");
    if (ctaLink) {
      const a = document.createElement("a");
      a.href = ctaLink.getAttribute("href") || ctaLink.href;
      a.textContent = ctaLink.textContent.replace(/\s+/g, " ").trim() || "Zum Angebot";
      const p = document.createElement("p");
      p.appendChild(a);
      textContainer.appendChild(p);
    }
    cells.push([textContainer]);
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-product", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-pricing.js
  function parse2(element, { document }) {
    const scope = element.children.length > 0 ? element : element.closest("section") || element.parentElement || document.body;
    const cells = [];
    const slides = scope.querySelectorAll('[role="group"]');
    const cardContainers = slides.length > 0 ? slides : scope.querySelectorAll("swiper-slide, ui-components-teaser-product");
    cardContainers.forEach((card) => {
      const imageFrag = document.createDocumentFragment();
      const carrierImg = card.querySelector('img[src*="vodafone"], img[src*="telekom"], img[src*="o2"], img[alt*="check"]');
      if (carrierImg && carrierImg.src && !carrierImg.src.startsWith("data:")) {
        const img = document.createElement("img");
        img.src = carrierImg.getAttribute("src") || carrierImg.src;
        img.alt = carrierImg.alt || "";
        imageFrag.appendChild(img);
      }
      const textFrag = document.createDocumentFragment();
      let hasText = false;
      const promoPs = card.querySelectorAll("p");
      for (const p of promoPs) {
        const cls = p.className || "";
        if ((cls.includes("truncate") || cls.includes("text-xs") || cls.includes("text-[12px]")) && p.textContent.trim().length < 25 && p.textContent.trim().length > 3) {
          const promoText = p.textContent.trim();
          if (promoText.includes("%") || promoText.includes("Ersparnis") || promoText.includes("Neuheit") || promoText.includes("Highlight")) {
            const em = document.createElement("em");
            em.textContent = promoText;
            textFrag.appendChild(em);
            hasText = true;
            break;
          }
        }
      }
      const headerP = card.querySelector(".teaser-header > p") || card.querySelector('p[class*="font-bold"], p[class*="font-extrabold"]');
      if (headerP) {
        const titleText = headerP.textContent.trim();
        if (titleText && titleText.length > 3) {
          const strong = document.createElement("strong");
          strong.textContent = titleText;
          textFrag.appendChild(strong);
          hasText = true;
        }
      } else {
        for (const p of promoPs) {
          const text = p.textContent.trim();
          if (text.length > 5 && text.length < 40 && !text.includes("%") && !text.includes("Ersparnis")) {
            const strong = document.createElement("strong");
            strong.textContent = text;
            textFrag.appendChild(strong);
            hasText = true;
            break;
          }
        }
      }
      const featureItems = card.querySelectorAll('[role="listitem"] p, li p');
      if (featureItems.length > 0) {
        const ul = document.createElement("ul");
        featureItems.forEach((fi) => {
          const featureText = fi.textContent.trim();
          if (featureText && featureText.length > 2) {
            const li = document.createElement("li");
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
        const priceText = priceArea.textContent.replace(/\s+/g, " ").trim();
        if (priceText) {
          const p = document.createElement("p");
          p.textContent = priceText;
          textFrag.appendChild(p);
          hasText = true;
        }
      }
      const ctaLink = card.querySelector("a[href]");
      if (ctaLink) {
        const a = document.createElement("a");
        a.href = ctaLink.getAttribute("href") || ctaLink.href;
        a.textContent = ctaLink.textContent.replace(/\s+/g, " ").trim() || "Zu den Tarifdetails";
        textFrag.appendChild(a);
        hasText = true;
      }
      if (hasText) {
        cells.push([imageFrag, textFrag]);
      }
    });
    if (cells.length === 0) {
      const fallbackText = document.createDocumentFragment();
      const p = document.createElement("p");
      p.textContent = scope.textContent.replace(/\s+/g, " ").trim().substring(0, 200);
      fallbackText.appendChild(p);
      cells.push([document.createDocumentFragment(), fallbackText]);
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-pricing", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/carousel-product.js
  function parse3(element, { document }) {
    const scope = element.children.length > 0 ? element : element.closest("section") || element.parentElement || document.body;
    const cells = [];
    const slides = scope.querySelectorAll('[role="group"]');
    const cardContainers = slides.length > 0 ? slides : scope.querySelectorAll("swiper-slide, ui-components-teaser-product");
    cardContainers.forEach((slide) => {
      const imageFrag = document.createDocumentFragment();
      const productImg = slide.querySelector('img[alt*="Vorderseite"], img[alt*="vorderseite"]');
      if (productImg) {
        const img = document.createElement("img");
        img.src = productImg.getAttribute("src") || productImg.src;
        img.alt = productImg.alt || "";
        imageFrag.appendChild(img);
      } else {
        const allImgs = slide.querySelectorAll("img");
        for (const i of allImgs) {
          const src = i.getAttribute("src") || i.src || "";
          if (src && !src.startsWith("data:") && !src.includes("energieeffizienz") && !src.includes("width=60") && !src.includes("arrow") && !src.includes("check")) {
            const img = document.createElement("img");
            img.src = src;
            img.alt = i.alt || "";
            imageFrag.appendChild(img);
            break;
          }
        }
      }
      const textFrag = document.createDocumentFragment();
      let hasText = false;
      const labelPs = slide.querySelectorAll("p");
      for (const p of labelPs) {
        const cls = p.className || "";
        const text = p.textContent.trim();
        if ((cls.includes("truncate") || cls.includes("text-xs")) && text.length < 20 && text.length > 2) {
          const em = document.createElement("em");
          em.textContent = text;
          textFrag.appendChild(em);
          hasText = true;
          break;
        }
      }
      for (const p of labelPs) {
        const text = p.textContent.trim();
        if (text.length > 5 && text.length < 40 && !text.includes("%") && !text.includes("Mbit") && !text.includes("Laufzeit") && !text.includes("Volumen")) {
          const cls = p.className || "";
          if (!cls.includes("truncate") && !cls.includes("text-xs")) {
            const strong = document.createElement("strong");
            strong.textContent = text;
            textFrag.appendChild(strong);
            hasText = true;
            break;
          }
        }
      }
      const ctaLink = slide.querySelector("a[href]");
      if (ctaLink) {
        const a = document.createElement("a");
        a.href = ctaLink.getAttribute("href") || ctaLink.href;
        a.textContent = ctaLink.textContent.replace(/\s+/g, " ").trim() || "Details";
        textFrag.appendChild(a);
        hasText = true;
      }
      if (hasText || imageFrag.querySelector("img")) {
        cells.push([imageFrag, textFrag]);
      }
    });
    if (cells.length === 0) {
      const imageFrag = document.createDocumentFragment();
      const textFrag = document.createDocumentFragment();
      const anyP = scope.querySelector("p");
      if (anyP) {
        const strong = document.createElement("strong");
        strong.textContent = anyP.textContent.trim();
        textFrag.appendChild(strong);
      }
      cells.push([imageFrag, textFrag]);
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "carousel-product", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/hero-promo.js
  function parse4(element, { document }) {
    const scope = element.children.length > 0 ? element : element.closest("section") || element.parentElement || document.body;
    const cells = [];
    const imageCell = document.createDocumentFragment();
    let imgEl = scope.querySelector("picture img");
    if (!imgEl) imgEl = scope.querySelector('img[alt*="waipu"], img[alt*="TV"]');
    if (!imgEl) {
      const allImgs = scope.querySelectorAll("img");
      for (const img of allImgs) {
        const src = img.getAttribute("src") || img.src || "";
        if (src && !src.startsWith("data:") && !src.includes("arrow") && !src.includes("check")) {
          imgEl = img;
          break;
        }
      }
    }
    if (imgEl) {
      const img = document.createElement("img");
      img.src = imgEl.getAttribute("src") || imgEl.src;
      img.alt = imgEl.alt || "";
      imageCell.appendChild(img);
    }
    cells.push([imageCell]);
    const textCell = document.createDocumentFragment();
    const allPs = Array.from(scope.querySelectorAll("p"));
    let headingEl = null;
    let subtitleEl = null;
    let descriptionEl = null;
    for (const p of allPs) {
      const cls = p.className || "";
      const text = p.textContent.trim();
      if (!text) continue;
      if (cls.includes("text-5xl") || cls.includes("text-[40px]") || cls.includes("font-extrabold") || cls.includes("font-bold")) {
        headingEl = p;
      } else if (cls.includes("text-sm") || cls.includes("text-md") || cls.includes("font-secondary") && text.length < 20) {
        subtitleEl = p;
      } else if (text.length > 50 && (cls.includes("text-xl") || cls.includes("text-[20px]") || cls.includes("font-medium"))) {
        descriptionEl = p;
      }
    }
    if (!headingEl && !subtitleEl && !descriptionEl) {
      const textPs = allPs.filter((p) => p.textContent.trim().length > 3);
      if (textPs.length >= 3) {
        subtitleEl = textPs[0];
        headingEl = textPs[1];
        descriptionEl = textPs[2];
      } else if (textPs.length === 2) {
        headingEl = textPs[0];
        descriptionEl = textPs[1];
      } else if (textPs.length === 1) {
        headingEl = textPs[0];
      }
    }
    if (headingEl) {
      const h2 = document.createElement("h2");
      h2.textContent = headingEl.textContent.trim();
      textCell.appendChild(h2);
    }
    if (subtitleEl) {
      const h3 = document.createElement("h3");
      h3.textContent = subtitleEl.textContent.trim();
      textCell.appendChild(h3);
    }
    if (descriptionEl) {
      const p = document.createElement("p");
      p.textContent = descriptionEl.textContent.trim();
      textCell.appendChild(p);
    }
    const ctaLink = scope.querySelector("a[href]");
    if (ctaLink) {
      const a = document.createElement("a");
      a.href = ctaLink.getAttribute("href") || ctaLink.href;
      a.textContent = ctaLink.textContent.replace(/\s+/g, " ").trim() || "Zu den Angeboten";
      const p = document.createElement("p");
      p.appendChild(a);
      textCell.appendChild(p);
    }
    cells.push([textCell]);
    const block = WebImporter.Blocks.createBlock(document, { name: "hero-promo", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/cards-icon.js
  function parse5(element, { document }) {
    const scope = element.children.length > 0 ? element : element.closest("section") || element.parentElement || document.body;
    const cells = [];
    const workflowCards = scope.querySelectorAll("requirement-entry-workflow");
    const cardButtons = scope.querySelectorAll('button[class*="cursor-pointer"]');
    if (workflowCards.length > 0) {
      workflowCards.forEach((card) => {
        const icon = card.querySelector("img");
        const paragraphs = card.querySelectorAll("p");
        const title = paragraphs.length > 0 ? paragraphs[0] : null;
        const desc = paragraphs.length > 1 ? paragraphs[1] : null;
        const imageCell = document.createDocumentFragment();
        if (icon) imageCell.appendChild(icon);
        const textCell = document.createDocumentFragment();
        if (title) {
          const strong = document.createElement("strong");
          strong.textContent = title.textContent.trim();
          textCell.appendChild(strong);
        }
        if (desc) {
          textCell.appendChild(document.createElement("br"));
          const span = document.createElement("span");
          span.textContent = desc.textContent.trim();
          textCell.appendChild(span);
        }
        cells.push([imageCell, textCell]);
      });
      const bottomLink = scope.querySelector("requirement-bottom-link");
      if (bottomLink) {
        const icon = bottomLink.querySelector("img");
        const paragraphs = bottomLink.querySelectorAll("p");
        const title = paragraphs.length > 0 ? paragraphs[0] : null;
        const desc = paragraphs.length > 1 ? paragraphs[1] : null;
        const imageCell = document.createDocumentFragment();
        if (icon) imageCell.appendChild(icon);
        const textCell = document.createDocumentFragment();
        if (title) {
          const strong = document.createElement("strong");
          strong.textContent = title.textContent.trim();
          textCell.appendChild(strong);
        }
        if (desc) {
          textCell.appendChild(document.createElement("br"));
          const span = document.createElement("span");
          span.textContent = desc.textContent.trim();
          textCell.appendChild(span);
        }
        cells.push([imageCell, textCell]);
      }
    } else if (cardButtons.length > 0) {
      cardButtons.forEach((btn) => {
        const btnText = btn.textContent.replace(/\s+/g, " ").trim();
        if (btnText.length < 5) return;
        const icon = btn.querySelector('img[alt*="Icon"], img[alt*="Kunde"], img[src*="icon"], img[src*="ctfassets"]');
        const paragraphs = btn.querySelectorAll("p");
        let title = null;
        let desc = null;
        for (const p of paragraphs) {
          const text = p.textContent.trim();
          if (!text) continue;
          if (!title) {
            title = text;
          } else if (!desc) {
            desc = text;
          }
        }
        if (!title) return;
        const imageCell = document.createDocumentFragment();
        if (icon) {
          const img = document.createElement("img");
          img.src = icon.getAttribute("src") || icon.src;
          img.alt = icon.alt || "";
          imageCell.appendChild(img);
        }
        const textCell = document.createDocumentFragment();
        const strong = document.createElement("strong");
        strong.textContent = title;
        textCell.appendChild(strong);
        if (desc) {
          textCell.appendChild(document.createElement("br"));
          const span = document.createElement("span");
          span.textContent = desc;
          textCell.appendChild(span);
        }
        cells.push([imageCell, textCell]);
      });
    }
    if (cells.length === 0) {
      const textCell = document.createDocumentFragment();
      const p = document.createElement("p");
      p.textContent = scope.textContent.replace(/\s+/g, " ").trim().substring(0, 200);
      textCell.appendChild(p);
      cells.push([document.createDocumentFragment(), textCell]);
    }
    const block = WebImporter.Blocks.createBlock(document, { name: "cards-icon", cells });
    element.replaceWith(block);
  }

  // tools/importer/parsers/columns-highlight.js
  function parse6(element, { document }) {
    const scope = element.children.length > 0 ? element : element.closest("section") || element.parentElement || document.body;
    let headingText = "";
    const headlineEl = scope.querySelector("ui-components-headline p");
    if (headlineEl && headlineEl.textContent.trim()) {
      headingText = headlineEl.textContent.trim();
    } else {
      const allPs2 = scope.querySelectorAll("p");
      for (const p of allPs2) {
        const text = p.textContent.trim();
        if (text.length > 5 && text.length < 50) {
          headingText = text;
          break;
        }
      }
    }
    let descText = "";
    const allPs = scope.querySelectorAll("p");
    for (const p of allPs) {
      const text = p.textContent.trim();
      if (text.length > 20 && text !== headingText) {
        descText = text;
        break;
      }
    }
    const ctaLink = scope.querySelector("a[href]");
    let bgImgSrc = "";
    const bgDiv = scope.querySelector(".header-background") || scope.querySelector('div[class*="absolute"][class*="bg-cover"]');
    if (bgDiv && typeof window !== "undefined") {
      try {
        const computed = window.getComputedStyle(bgDiv);
        const bgImage = computed.backgroundImage || "";
        const urlMatch = bgImage.match(/url\(["']?(https?:\/\/[^"')]+)["']?\)/);
        if (urlMatch) bgImgSrc = urlMatch[1];
      } catch (e) {
      }
    }
    if (!bgImgSrc && bgDiv) {
      const inlineStyle = bgDiv.getAttribute("style") || "";
      const bgMatch = inlineStyle.match(/background-image:\s*url\(["']?([^"')]+)["']?\)/);
      if (bgMatch) bgImgSrc = bgMatch[1];
    }
    if (!bgImgSrc) {
      const img = scope.querySelector('img[src*="ctfassets"], img[src*=".jpg"], img[src*=".png"]');
      if (img) bgImgSrc = img.getAttribute("src") || img.src;
    }
    const textCell = [];
    if (headingText) {
      const h2 = document.createElement("h2");
      h2.textContent = headingText;
      textCell.push(h2);
    }
    if (descText) {
      const p = document.createElement("p");
      p.textContent = descText;
      textCell.push(p);
    }
    if (ctaLink) {
      const a = document.createElement("a");
      a.href = ctaLink.getAttribute("href") || ctaLink.href;
      a.textContent = ctaLink.textContent.replace(/\s+/g, " ").trim() || "Shop finden";
      textCell.push(a);
    }
    const imageCell = [];
    if (bgImgSrc) {
      const img = document.createElement("img");
      img.src = bgImgSrc;
      img.alt = "freenet Shop";
      imageCell.push(img);
    }
    const cells = [[textCell, imageCell]];
    const block = WebImporter.Blocks.createBlock(document, { name: "columns-highlight", cells });
    element.replaceWith(block);
  }

  // tools/importer/transformers/freenet-cleanup.js
  var H = { before: "beforeTransform", after: "afterTransform" };
  function transform(hookName, element, payload) {
    if (hookName === H.before) {
      WebImporter.DOMUtils.remove(element, [
        "#nk-overlay",
        ".search-overlay__backdrop",
        ".search-overlay",
        "#outdated-browser"
      ]);
    }
    if (hookName === H.after) {
      WebImporter.DOMUtils.remove(element, ["header.site-md__header"]);
      WebImporter.DOMUtils.remove(element, [".nav-breadcrumb"]);
      WebImporter.DOMUtils.remove(element, ["ecom-footer"]);
      WebImporter.DOMUtils.remove(element, ["noscript", "link", "iframe"]);
    }
  }

  // tools/importer/transformers/freenet-sections.js
  var H2 = { after: "afterTransform" };
  function transform2(hookName, element, payload) {
    if (hookName === H2.after) {
      const sections = payload && payload.template && payload.template.sections;
      if (!sections || sections.length < 2) return;
      const document = element.ownerDocument;
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        const sectionEl = element.querySelector(section.selector);
        if (!sectionEl) continue;
        if (section.style) {
          const metadataBlock = WebImporter.Blocks.createBlock(document, {
            name: "Section Metadata",
            cells: { style: section.style }
          });
          sectionEl.after(metadataBlock);
        }
        if (i > 0) {
          const hr = document.createElement("hr");
          sectionEl.before(hr);
        }
      }
    }
  }

  // tools/importer/import-homepage.js
  var parsers = {
    "hero-product": parse,
    "cards-pricing": parse2,
    "carousel-product": parse3,
    "hero-promo": parse4,
    "cards-icon": parse5,
    "columns-highlight": parse6
  };
  var PAGE_TEMPLATE = {
    name: "homepage",
    description: "freenet.de homepage - main landing page with news, services, and promotional content",
    urls: [
      "https://freenet.de"
    ],
    blocks: [
      {
        name: "hero-product",
        instances: ["section.js-startseite-nk-buhne-basic ecom-stage-basic"]
      },
      {
        name: "cards-pricing",
        instances: ["section.js-startseite-nk-sim-only-teaser ecom-teaser-slider"]
      },
      {
        name: "carousel-product",
        instances: ["section.js-startseite-nk-bundle-teaser ecom-teaser-slider"]
      },
      {
        name: "hero-promo",
        instances: ["section.js-startseite-nk-generisch-waipu-tv ecom-info-box"]
      },
      {
        name: "cards-icon",
        instances: ["section.js-startseite-nk-bedarfskomponente ecom-requirement"]
      },
      {
        name: "columns-highlight",
        instances: ["section.js-startseite-nk-shopfinder ecom-category"]
      }
    ],
    sections: [
      {
        id: "section-1",
        name: "Hero Stage",
        selector: "section.js-startseite-nk-buhne-basic",
        style: null,
        blocks: ["hero-product"],
        defaultContent: []
      },
      {
        id: "section-2",
        name: "Tariff Selection",
        selector: "section.js-startseite-nk-sim-only-teaser",
        style: null,
        blocks: ["cards-pricing"],
        defaultContent: ["section.js-startseite-nk-sim-only-teaser .ecom-fnm-text-center"]
      },
      {
        id: "section-3",
        name: "Devices with Tariff",
        selector: "section.js-startseite-nk-bundle-teaser",
        style: null,
        blocks: ["carousel-product"],
        defaultContent: ["section.js-startseite-nk-bundle-teaser .ecom-fnm-text-center"]
      },
      {
        id: "section-4",
        name: "TV Streaming Promo",
        selector: "section.js-startseite-nk-generisch-waipu-tv",
        style: "dark",
        blocks: ["hero-promo"],
        defaultContent: []
      },
      {
        id: "section-5",
        name: "Search / Needs Component",
        selector: "section.js-startseite-nk-bedarfskomponente",
        style: null,
        blocks: ["cards-icon"],
        defaultContent: ["section.js-startseite-nk-bedarfskomponente .ecom-fnm-text-center"]
      },
      {
        id: "section-6",
        name: "Shop Finder",
        selector: "section.js-startseite-nk-shopfinder",
        style: "accent",
        blocks: ["columns-highlight"],
        defaultContent: []
      }
    ]
  };
  var transformers = [
    transform,
    ...PAGE_TEMPLATE.sections && PAGE_TEMPLATE.sections.length > 1 ? [transform2] : []
  ];
  function executeTransformers(hookName, element, payload) {
    const enhancedPayload = __spreadProps(__spreadValues({}, payload), {
      template: PAGE_TEMPLATE
    });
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
            section: blockDef.section || null
          });
        });
      });
    });
    console.log(`Found ${pageBlocks.length} block instances on page`);
    return pageBlocks;
  }
  var import_homepage_default = {
    transform: (payload) => {
      const { document, url, params } = payload;
      const main = document.body;
      executeTransformers("beforeTransform", main, payload);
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
      executeTransformers("afterTransform", main, payload);
      const hr = document.createElement("hr");
      main.appendChild(hr);
      WebImporter.rules.createMetadata(main, document);
      WebImporter.rules.transformBackgroundImages(main, document);
      WebImporter.rules.adjustImageUrls(main, url, params.originalURL);
      const path = WebImporter.FileUtils.sanitizePath(
        new URL(params.originalURL).pathname.replace(/\/$/, "").replace(/\.html$/, "") || "/index"
      );
      return [{
        element: main,
        path,
        report: {
          title: document.title,
          template: PAGE_TEMPLATE.name,
          blocks: pageBlocks.map((b) => b.name)
        }
      }];
    }
  };
  return __toCommonJS(import_homepage_exports);
})();
