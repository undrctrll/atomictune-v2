/**
 * Smooth-scroll the page to the element matching the given CSS selector/hash.
 * @example scrollTo("#about")
 */
export const scrollTo = (href: string): void => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
};
