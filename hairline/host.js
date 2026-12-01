/*
 * The site's host for Hairline figures: the page around a figure, as the skill's bench is the page on its
 * own. A slot in the markup names its figure:
 *   <div class="hl" data-hl-slot="forklift" data-hl-play>
 *     <div class="hl__stage" data-hl-stage role="img" aria-label="..."></div>
 *     <span data-hl-read data-rest="Forklift tablet"></span>
 *   </div>
 * Each figure file (copied wrapped in its own function by scripts/make-html.mjs) calls hairline(figure) when
 * it loads; this mounts it into every slot naming it, at the middle of its range. data-hl-play walks the
 * figure's tour until a hand arrives, so a phone, with no hover, still sees it answer. The slot's
 * data-hl-active carries the read-out, for a legend in the page to follow.
 */
(() => {
  window.hairline = (figure) => {
    document.querySelectorAll(`[data-hl-slot="${figure.name}"]`).forEach((slot) => {
      if (slot.dataset.hlMounted) return;
      slot.dataset.hlMounted = '1';
      HL.inject(document);
      const stage = slot.querySelector('[data-hl-stage]') || slot;
      stage.setAttribute('data-hairline', figure.name);
      const svg = HL.mk('svg', { viewBox: '0 0 400 320', 'aria-hidden': 'true', focusable: 'false' }, stage);
      const out = slot.querySelector('[data-hl-read]');
      let text = null;
      const read = {
        get textContent() { return text; },
        set textContent(value) {
          text = value == null ? '' : String(value);
          slot.dataset.hlActive = text;
          if (out) out.textContent = text === 'rest' ? out.dataset.rest || '' : text;
        },
      };
      figure.mount({ stage, svg, read }, figure.range[1]);
      if (text === null) read.textContent = 'rest';
      if (slot.hasAttribute('data-hl-play')) HL.tour(stage, figure.tour || HL.LAP);
    });
  };
})();
