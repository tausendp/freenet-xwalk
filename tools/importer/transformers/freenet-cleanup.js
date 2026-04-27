/* eslint-disable */
/* global WebImporter */

/**
 * Transformer: freenet cleanup
 * Removes non-authorable site chrome and global elements.
 * All selectors verified against migration-work/cleaned.html.
 */
const H = { before: 'beforeTransform', after: 'afterTransform' };

export default function transform(hookName, element, payload) {
  if (hookName === H.before) {
    // Remove overlays and modals that block parsing
    // Found: <div id="nk-overlay" class="content-overlay"> (line 2)
    // Found: <div class="search-overlay__backdrop ..."> (line 648)
    // Found: <div class="search-overlay hide"> (line 650)
    // Found: <div id="outdated-browser" class="message-outdated"> (line 32)
    WebImporter.DOMUtils.remove(element, [
      '#nk-overlay',
      '.search-overlay__backdrop',
      '.search-overlay',
      '#outdated-browser',
    ]);
  }

  if (hookName === H.after) {
    // Remove non-authorable site chrome
    // Found: <header class="site-md__header header"> (line 47)
    WebImporter.DOMUtils.remove(element, ['header.site-md__header']);

    // Found: <div class="nav-breadcrumb"> (line 643)
    WebImporter.DOMUtils.remove(element, ['.nav-breadcrumb']);

    // Found: <ecom-footer> (line 2952)
    WebImporter.DOMUtils.remove(element, ['ecom-footer']);

    // Remove safe leftover elements
    WebImporter.DOMUtils.remove(element, ['noscript', 'link', 'iframe']);
  }
}
