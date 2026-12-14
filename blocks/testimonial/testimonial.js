/**
 * Turns each authored row (quote | author) into a figure.
 * @param {Element} block The testimonial block element
 */
export default function decorate(block) {
  [...block.children].forEach((row) => {
    const [quote, author] = row.children;
    const figure = document.createElement('figure');

    const blockquote = document.createElement('blockquote');
    blockquote.append(...quote.childNodes);
    figure.append(blockquote);

    // the author cell is optional
    if (author?.textContent.trim()) {
      const figcaption = document.createElement('figcaption');
      figcaption.append(...author.childNodes);
      figure.append(figcaption);
    }

    row.replaceWith(figure);
  });
}
