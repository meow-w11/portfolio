/* Light content protection: no casual copying or saving of the work */
(function () {
  var OK = 'input, textarea, select, [contenteditable], .ctd-mail, .allow-copy, a[href^="mailto:"]';
  function allowed(n) {
    n = n && (n.nodeType === 1 ? n : n.parentElement);
    return !!(n && n.closest(OK));
  }
  document.addEventListener('contextmenu', function (e) { if (!allowed(e.target)) e.preventDefault(); });
  document.addEventListener('dragstart', function (e) {
    var t = e.target;
    if (t && t.nodeType === 1 && /^(IMG|VIDEO|SVG|PICTURE)$/i.test(t.tagName)) e.preventDefault();
  });
  function guard(e) {
    var s = window.getSelection && getSelection();
    if (s && s.rangeCount && !s.isCollapsed && allowed(s.anchorNode) && allowed(s.focusNode)) return;
    e.preventDefault();
  }
  document.addEventListener('copy', guard);
  document.addEventListener('cut', guard);
  // No download button or picture-in-picture on the videos
  function lockVideos() {
    document.querySelectorAll('video').forEach(function (v) {
      v.setAttribute('controlsList', 'nodownload noremoteplayback noplaybackrate');
      v.setAttribute('disablepictureinpicture', '');
      v.disablePictureInPicture = true;
    });
  }
  lockVideos();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', lockVideos);
})();
