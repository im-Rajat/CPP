/* Click a link to a code file (.cpp, .c, .h, .hpp, .py ...) and the code opens in a popup on the page,
   with colours and line numbers, instead of leaving the notes (or downloading the file).
   Works on every page, also with instant navigation, because the click is caught on the document. */
(function () {
  var dialog, title, code, ghLink;

  function set(s) { var o = {}; s.split(" ").forEach(function (w) { o[w] = 1; }); return o; }

  // Colour classes: k = keyword, t = type / class name, v = constant (true, None), b = library name (cout, print),
  // f = function name, s = string, n = number, c = comment, d = #include / decorator
  var LANGS = {
    cpp: {
      keywords: set("alignas alignof and asm auto break case catch class const constexpr const_cast continue default " +
        "delete do dynamic_cast else enum explicit export extern final for friend goto if inline mutable namespace new " +
        "noexcept not operator or override private protected public register reinterpret_cast return sizeof static " +
        "static_assert static_cast struct switch template throw try typedef typeid typename union using virtual " +
        "volatile while xor"),
      types: set("bool char char16_t char32_t double float int long short signed unsigned void wchar_t size_t " +
        "int8_t int16_t int32_t int64_t uint8_t uint16_t uint32_t uint64_t string wstring vector map set list array " +
        "pair tuple queue stack deque unique_ptr shared_ptr weak_ptr ostream istream"),
      constants: set("true false nullptr NULL this"),
      builtins: set("cout cin cerr endl printf scanf puts getchar malloc free calloc realloc strlen strcpy memcpy " +
        "sort swap move make_unique make_shared make_pair getline std"),
      comment: "//[^\\n]*|/\\*[\\s\\S]*?\\*/",
      pre: true,
      nameAfter: { "class": "t", "struct": "t", "enum": "t", "namespace": "t", "union": "t" }
    },
    java: {
      keywords: set("abstract assert break case catch class const continue default do else enum extends final finally " +
        "for goto if implements import instanceof interface native new package private protected public return " +
        "static strictfp super switch synchronized this throw throws transient try volatile while var record"),
      types: set("boolean byte char double float int long short void String Integer Long Double Float Boolean " +
        "Character Byte Short Object Number List ArrayList LinkedList Map HashMap TreeMap Set HashSet TreeSet " +
        "Queue Deque Stack Optional Scanner Thread Runnable Exception RuntimeException Math StringBuilder"),
      constants: set("true false null"),
      builtins: set("System out err in println print printf main length size get put add remove equals " +
        "hashCode toString valueOf"),
      comment: "//[^\\n]*|/\\*[\\s\\S]*?\\*/",
      decorator: true,
      nameAfter: { "class": "t", "interface": "t", "enum": "t", "record": "t", "extends": "t", "implements": "t", "new": "t" }
    },
    py: {
      keywords: set("and as assert async await break class continue def del elif else except finally for from " +
        "global if import in is lambda nonlocal not or pass raise return try while with yield"),
      types: {},
      constants: set("True False None self cls"),
      builtins: set("print len range int str float list dict set tuple open input type isinstance enumerate zip " +
        "map filter sum min max abs sorted reversed super object bool bytes round format repr id any all iter next " +
        "getattr setattr hasattr Exception ValueError KeyError"),
      comment: "#[^\\n]*",
      triple: true,
      decorator: true,
      nameAfter: { "def": "f", "class": "t" }
    }
  };
  var EXT = { py: "py", cpp: "cpp", cc: "cpp", cxx: "cpp", c: "cpp", h: "cpp", hpp: "cpp", java: "java" };

  function pattern(L) {
    return new RegExp(
      "(" + L.comment + ")" +                                                         // 1 comment
      "|(" + (L.triple ? "[rbfuRBFU]{0,2}(?:\"\"\"[\\s\\S]*?\"\"\"|'''[\\s\\S]*?''')" : "(?!)") + ")" + // 2 triple quoted string
      "|((?:[rbfuRBFULu8]{0,2})(?:\"(?:\\\\.|[^\"\\\\\\n])*\"|'(?:\\\\.|[^'\\\\\\n])*'))" +  // 3 string
      "|(" + (L.decorator ? "@[A-Za-z_][\\w.]*" : "(?!)") + ")" +                    // 4 decorator
      "|(" + (L.pre ? "^[ \\t]*#[ \\t]*[A-Za-z_]+" : "(?!)") + ")" +                  // 5 #include, #define
      "|(" + (L.pre ? "<[A-Za-z_][\\w./]*>" : "(?!)") + ")" +                         // 6 <iostream>
      "|(\\b(?:0[xX][0-9a-fA-F]+|0[bB][01]+|\\d+\\.?\\d*(?:[eE][+-]?\\d+)?)[uUlLfF]*\\b)" + // 7 number
      "|([A-Za-z_]\\w*)", "gm");                                                      // 8 word
  }

  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  // A token can run over several lines (comments, triple quotes), so each line gets its own span
  function span(cls, text) {
    return text.split("\n").map(function (part) {
      return part ? '<span class="' + cls + '">' + esc(part) + "</span>" : "";
    }).join("\n");
  }

  function highlight(src, lang) {
    var L = LANGS[lang], re = pattern(L), out = "", last = 0, prev = "", m;
    while ((m = re.exec(src))) {
      if (m[0] === "") { re.lastIndex++; continue; }
      out += esc(src.slice(last, m.index));
      last = re.lastIndex;
      var t = m[0], skip = false;
      if (m[1]) out += span("py-c", t);
      else if (m[2] || m[3]) out += span("py-s", t);
      else if (m[4] || m[5]) out += span("py-d", t);
      else if (m[6]) out += (prev === "#include" ? span("py-s", t) : esc(t));
      else if (m[7]) out += span("py-n", t);
      else {
        var cls = "", after = L.nameAfter[prev];
        if (after) cls = "py-" + after;
        else if (L.keywords[t]) cls = "py-k";
        else if (L.constants[t]) cls = "py-v";
        else if (L.types[t]) cls = "py-t";
        else if (L.builtins[t]) cls = "py-b";
        else if (src.charAt(last) === "(") cls = "py-f";
        out += cls ? span(cls, t) : esc(t);
        prev = t; skip = true;
      }
      if (!skip) prev = m[5] ? t.replace(/[ \t]/g, "") : "";
    }
    out += esc(src.slice(last));
    return out.split("\n").map(function (l) { return '<span class="py-line">' + l + "</span>"; }).join("\n");
  }

  function build() {
    dialog = document.createElement("dialog");
    dialog.className = "code-popup";
    dialog.innerHTML =
      '<div class="code-popup__bar">' +
      '<strong class="code-popup__title"></strong>' +
      '<span class="code-popup__buttons">' +
      '<button type="button" data-act="copy">Copy</button>' +
      '<a data-act="github" target="_blank" rel="noopener">GitHub</a>' +
      '<button type="button" data-act="close">Close</button>' +
      "</span></div>" +
      '<pre class="code-popup__code"><code></code></pre>';
    document.body.appendChild(dialog);
    title = dialog.querySelector(".code-popup__title");
    code = dialog.querySelector("code");
    ghLink = dialog.querySelector('[data-act="github"]');

    dialog.addEventListener("click", function (e) {
      var act = e.target.getAttribute && e.target.getAttribute("data-act");
      if (act === "close" || e.target === dialog) dialog.close();   // Close button, or a click outside the box
      if (act === "copy") {
        navigator.clipboard.writeText(code.textContent);
        e.target.textContent = "Copied";
        setTimeout(function () { e.target.textContent = "Copy"; }, 1200);
      }
    });
  }

  // Link to the same file on GitHub: the repo link from the header + the file's path on the site
  function githubUrl(url) {
    var repo = document.querySelector("a.md-source");
    if (!repo) return null;
    var siteRoot = location.pathname.split("/").slice(0, 2).join("/") + "/";   // like /CPP/
    var path = decodeURIComponent(url.pathname);
    return repo.href.replace(/\/$/, "") + "/blob/main/" + path.replace(siteRoot, "");
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
    var url = new URL(a.href, location.href);
    var ext = (url.pathname.match(/\.([A-Za-z]+)$/) || [])[1];
    var lang = ext && EXT[ext.toLowerCase()];
    if (url.origin !== location.origin || !lang) return;

    e.preventDefault();
    if (!dialog) build();
    title.textContent = decodeURIComponent(url.pathname.split("/").pop());
    code.textContent = "Loading...";
    var gh = githubUrl(url);
    if (gh) { ghLink.href = gh; ghLink.hidden = false; } else { ghLink.hidden = true; }
    dialog.showModal();
    fetch(url.href)
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (t) {
        code.innerHTML = highlight(t.replace(/\r\n?/g, "\n").replace(/\n$/, ""), lang);
        dialog.querySelector("pre").scrollTop = 0;
      })
      .catch(function () { code.textContent = "Could not load the file."; });
  });
})();
