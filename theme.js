/* Day / night toggle shared by every BIO 112 page that has a dark theme.
   Load in <head> so the saved choice applies before the page paints.
   Order of preference: the student's saved choice, then the page's
   data-default-theme on <html>, then the device setting.
   The button goes wherever the page puts <span data-theme-slot></span>. */
(function () {
  var KEY = "bio112-theme";
  var root = document.documentElement;
  var media = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;

  function saved() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function chosen() { return saved() || root.getAttribute("data-default-theme"); }
  function current() { return chosen() || (media && media.matches ? "dark" : "light"); }
  function apply() {
    var c = chosen();
    if (c === "light" || c === "dark") root.setAttribute("data-theme", c);
    else root.removeAttribute("data-theme");
  }
  apply();

  var css =
    ".thbtn{display:inline-flex;align-items:center;gap:6px;font:inherit;font-weight:700;font-size:15px;line-height:1.2;" +
    "padding:8px 13px;border-radius:999px;border:1.5px solid var(--line,#d3dde7);background:var(--surface,#fff);" +
    "color:var(--ink,#14223a);cursor:pointer;white-space:nowrap;margin-left:0;flex:none}" +
    ".thbtn:hover{border-color:var(--arrow,#1683cc)}" +
    ".thbtn:focus-visible{outline:3px solid var(--arrow,#1683cc);outline-offset:2px}" +
    ".thbtn .thi{font-size:17px;line-height:1}" +
    "[hidden] + .thbtn{margin-left:auto}" +
    ".thcorner{position:absolute;top:14px;right:0}" +
    "@media (max-width:560px){.thbtn .tht{display:none}.thbtn{padding:7px 10px}}";

  function label(btn) {
    var dark = current() === "dark";
    btn.innerHTML = '<span class="thi" aria-hidden="true">' + (dark ? "\u2600\uFE0F" : "\uD83C\uDF19") +
      '</span><span class="tht">' + (dark ? "Day" : "Night") + "</span>";
    btn.setAttribute("aria-label", dark ? "Switch to day mode" : "Switch to night mode");
    btn.title = btn.getAttribute("aria-label");
  }

  function mount() {
    var slots = document.querySelectorAll("[data-theme-slot]");
    if (!slots.length) return;
    var st = document.createElement("style");
    st.textContent = css;
    document.head.appendChild(st);
    var btns = [];
    slots.forEach(function (slot) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "thbtn" + (slot.getAttribute("data-theme-slot") === "corner" ? " thcorner" : "");
      b.addEventListener("click", function () {
        var next = current() === "dark" ? "light" : "dark";
        try { localStorage.setItem(KEY, next); } catch (e) {}
        root.setAttribute("data-theme", next);
        btns.forEach(label);
      });
      label(b);
      btns.push(b);
      slot.replaceWith(b);
    });
    if (media && media.addEventListener) media.addEventListener("change", function () { btns.forEach(label); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
