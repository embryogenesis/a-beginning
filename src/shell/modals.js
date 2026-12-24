// SPDX-License-Identifier: AGPL-3.0-or-later
//
// The sheets that lie over everything (the centring meditation, About): one shared behaviour. A sheet joins S.modal while
// it is open (nothing advances, the picture's keys and pointer do nothing), keeps the focus inside itself (Tab cycles
// through its own controls, Escape closes it) and gives the focus back to where it came from. What each sheet fills
// itself with, and what else happens on opening (the meditation pauses the journey), is the caller's own.

const $ = (id) => document.getElementById(id);

/**
 * createSheet(S, {
 *   root: id of the sheet's element (shown by `hidden`), trigger: id of the button that has aria-expanded,
 *   scroller: id of the element scrolled to the top and focused on opening,
 *   controls(): the focusable elements, in Tab order,
 *   returnTo(opener): the element that gets the focus back on closing (none: the focus is released to the page),
 *   before(): optional, runs first on opening (the meditation pauses the journey), fill(): optional, fills the sheet,
 *   refuseWhenModal: opening does nothing while another sheet or the dialog is up,
 * }) -> { open(opener), close(), isOpen() }
 */
export function createSheet(S, { root, trigger, scroller, controls, returnTo, before = null, fill = null, refuseWhenModal = false }) {
  const st = { open: false, opener: null, wasModal: false };
  function open(opener = null) {
    if (st.open || (refuseWhenModal && S.modal)) return;
    st.open = true;
    st.opener = opener;
    if (before) before();
    st.wasModal = S.modal;
    S.modal = true;
    $(trigger).setAttribute('aria-expanded', 'true');
    if (fill) fill();
    $(root).hidden = false;
    $(scroller).scrollTop = 0;
    $(scroller).focus({ preventScroll: true });
  }
  function close() {
    if (!st.open) return;
    st.open = false;
    $(root).hidden = true;
    S.modal = st.wasModal;
    $(trigger).setAttribute('aria-expanded', 'false');
    const o = returnTo(st.opener);
    if (o) o.focus({ preventScroll: true });
    else if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur(); // released: the focus leaves the hidden sheet for the page
  }
  window.addEventListener('keydown', (e) => {
    if (!st.open) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); return; }
    if (e.key === 'Tab') { // the focus stays on the sheet and its own controls
      const bs = controls();
      const at = bs.indexOf(document.activeElement);
      const to = e.shiftKey ? (at <= 0 ? bs.length - 1 : at - 1) : (at < 0 || at >= bs.length - 1 ? 0 : at + 1);
      e.preventDefault(); bs[to].focus({ preventScroll: true });
      return;
    }
    // the picture's keys (Space, +, -, v) do nothing from behind the sheet; arrows, Home/End and Space scroll its text natively, Enter and Space still press a focused button
    e.stopPropagation();
  }, true);
  return { open, close, isOpen: () => st.open };
}
