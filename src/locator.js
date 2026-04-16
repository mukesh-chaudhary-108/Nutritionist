// src/locator.js
// Centralized locator helpers for UI elements – useful for end‑to‑end tests (Cypress, Playwright, etc.)
// Each function returns a DOM element (or NodeList) using query selectors that are stable across builds.

/** Navbar link by its displayed name */
export const getNavbarLink = (name) => {
    // NavLink renders an <a> with the exact text content
    return Array.from(document.querySelectorAll('nav a')).find((el) => el.textContent.trim() === name);
};

/** Hero section root element */
export const getHeroSection = () => document.querySelector('section[data-test="hero"]');

/** Footer social media icons (by name) */
export const getFooterSocialIcon = (iconName) => {
    // iconName should match the Lucide icon component name (e.g., 'Facebook', 'Twitter')
    return document.querySelector(`footer a svg[data-icon="${iconName}"]`);
};

/** Profile component sections */
export const getProfileSection = (sectionTitle) => {
    // Locate a heading within the Profile component that matches the given title
    const headings = document.querySelectorAll('section h3, section h2');
    return Array.from(headings).find((h) => h.textContent.trim() === sectionTitle);
};

/** Generic utility to get element by data-test attribute */
export const getByTestId = (id) => document.querySelector(`[data-test="${id}"]`);

/** Example usage in tests:
 *   const aboutLink = getNavbarLink('About');
 *   expect(aboutLink).toBeInTheDocument();
 */
