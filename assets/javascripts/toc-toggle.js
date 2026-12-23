// Adds a button in the header to hide / show the Table of Contents (right side of the page).
// The choice is remembered in the browser (localStorage).

var TOC_KEY = "toc-hidden";

function applyTocState() {
  var hidden = localStorage.getItem(TOC_KEY) === "1";
  document.documentElement.classList.toggle("toc-hidden", hidden);
}

function addTocButton() {
  if (document.getElementById("toc-toggle")) return;      // already added
  var header = document.querySelector(".md-header__inner");
  if (!header) return;

  var button = document.createElement("button");
  button.id = "toc-toggle";
  button.className = "toc-toggle";
  button.type = "button";
  button.title = "Show / hide Table of Contents";
  button.setAttribute("aria-label", "Show / hide Table of Contents");
  // "list" icon
  button.innerHTML =
    '<svg viewBox="0 0 24 24"><path d="M3 9h14V7H3v2m0 4h14v-2H3v2m0 4h14v-2H3v2m16 0h2v-2h-2v2m0-10v2h2V7h-2m0 6h2v-2h-2v2Z"/></svg>';

  button.addEventListener("click", function () {
    var hidden = !document.documentElement.classList.contains("toc-hidden");
    localStorage.setItem(TOC_KEY, hidden ? "1" : "0");
    applyTocState();
  });

  // put the button just before the search box
  var search = header.querySelector(".md-search");
  header.insertBefore(button, search);
}

// Click on the title "Table of Contents" to hide it
function addTitleClick() {
  var title = document.querySelector(".md-sidebar--secondary .md-nav__title");
  if (title && !title.dataset.tocClick) {
    title.dataset.tocClick = "1";
    title.addEventListener("click", function () {
      localStorage.setItem(TOC_KEY, "1");
      applyTocState();
    });
  }
}

// A small button on the right edge to bring the Table of Contents back
function addShowButton() {
  if (document.getElementById("toc-show")) return;
  var button = document.createElement("button");
  button.id = "toc-show";
  button.className = "toc-show";
  button.type = "button";
  button.textContent = "Table of Contents";
  button.addEventListener("click", function () {
    localStorage.setItem(TOC_KEY, "0");
    applyTocState();
  });
  document.body.appendChild(button);
}

// Runs on the first page and again after every page change (instant navigation).
document$.subscribe(function () {
  applyTocState();
  addTocButton();
  addTitleClick();
  addShowButton();
});
