/**
 * Sets inline styles from script instead of a `style` attribute.
 * The site's Content Security Policy blocks style attributes in the prerendered
 * HTML, and React does not repair them while hydrating. Pass the result as `ref`;
 * it is applied again on every render, so values may change.
 */
export const styleRef = (styles: Record<string, string>) => (el: HTMLElement | null) => {
	if (!el) return;
	for (const [name, value] of Object.entries(styles)) el.style.setProperty(name, value);
};
