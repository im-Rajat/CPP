/* Click a link to a code file and the code opens in a popup on the page, with colours and line numbers,
   instead of leaving the notes (GitHub Pages downloads many file types, like .py and .java, instead of showing them).
   This one file is the same in every notes repo. It works on every page, also with instant navigation,
   because the click is caught on the document.

   TO USE IN A NEW REPO (nothing inside these two files needs to change):
     1. Copy this file to assets/javascripts/code-popup.js and code-popup.css to assets/stylesheets/code-popup.css
     2. In mkdocs.yml add:   extra_css:        - assets/stylesheets/code-popup.css
                             extra_javascript: - assets/javascripts/code-popup.js
        (and keep repo_url set, so the GitHub button knows the repository)
     3. Link to the code file from a README with a normal relative link, like [app.py](app.py),
        and make sure the publish workflow does not leave that file out of the site.

   Supported files (see EXT at the bottom of LANGS): C / C++, Java, Python, SQL, JavaScript / TypeScript / JSON,
   CSS, shell scripts, YAML / INI / properties, XML and plain text (.txt, .log).
   .html is not included on purpose: those links are real pages. Other file types open as normal links. */
(function () {
  var dialog, title, code, ghLink;

  function set(s) { var o = {}; s.split(" ").forEach(function (w) { o[w] = 1; }); return o; }

  /* Colour classes (py-* names are historic): k keyword, t type / class name, v constant (true, None),
     b library or built-in name, f function name, s string, n number, c comment, d #include / @decorator / $variable.

     Settings of a language:
       comment   regex for comments            quote     extra string quote (` for JavaScript)
       prefix    strings can start with r, b, f, u, L, u8    triple   Python """ strings
       decorator regex for @name / $name       pre       C / C++ lines like #include
       tag       regex for XML tags            ci        keywords are not case sensitive (SQL)
       nameAfter word after these words is a class / table name      key   a word before ":" is a key */
  var CFAMILY = {
    keywords: "alignas alignof and asm auto break case catch class const constexpr const_cast continue default " +
      "delete do dynamic_cast else enum explicit export extern final for friend goto if inline mutable namespace new " +
      "noexcept not operator or override private protected public register reinterpret_cast return sizeof static " +
      "static_assert static_cast struct switch template throw try typedef typeid typename union using virtual " +
      "volatile while xor",
    types: "bool char char16_t char32_t double float int long short signed unsigned void wchar_t size_t " +
      "int8_t int16_t int32_t int64_t uint8_t uint16_t uint32_t uint64_t string wstring vector map set list array " +
      "pair tuple queue stack deque unique_ptr shared_ptr weak_ptr ostream istream",
    constants: "true false nullptr NULL this",
    builtins: "cout cin cerr endl printf scanf puts getchar malloc free calloc realloc strlen strcpy memcpy " +
      "sort swap move make_unique make_shared make_pair getline std",
    comment: "//[^\\n]*|/\\*[\\s\\S]*?\\*/", prefix: true, pre: true,
    nameAfter: "class struct enum namespace union"
  };

  var LANGS = {
    cpp: CFAMILY,
    java: {
      keywords: "abstract assert break case catch class const continue default do else enum extends final finally " +
        "for goto if implements import instanceof interface native new package private protected public return " +
        "static strictfp super switch synchronized this throw throws transient try volatile while var record",
      types: "boolean byte char double float int long short void String Integer Long Double Float Boolean " +
        "Character Byte Short Object Number List ArrayList LinkedList Map HashMap TreeMap Set HashSet TreeSet " +
        "Queue Deque Stack Optional Scanner Thread Runnable Exception RuntimeException Math StringBuilder",
      constants: "true false null",
      builtins: "System out err in println print printf main length size get put add remove equals hashCode toString valueOf",
      comment: "//[^\\n]*|/\\*[\\s\\S]*?\\*/", decorator: "@[A-Za-z_][\\w.]*",
      nameAfter: "class interface enum record extends implements new"
    },
    py: {
      keywords: "and as assert async await break class continue def del elif else except finally for from " +
        "global if import in is lambda nonlocal not or pass raise return try while with yield",
      constants: "True False None self cls",
      builtins: "print len range int str float list dict set tuple open input type isinstance enumerate zip " +
        "map filter sum min max abs sorted reversed super object bool bytes round format repr id any all iter next " +
        "getattr setattr hasattr Exception ValueError KeyError",
      comment: "#[^\\n]*", prefix: true, triple: true, decorator: "@[A-Za-z_][\\w.]*",
      nameAfter: "def:f class:t"
    },
    sql: {
      keywords: "select from where group by order having join inner left right full outer cross natural on as and or " +
        "not in is like between exists union all distinct insert into values update set delete create table database " +
        "schema drop alter add column primary key foreign references index view trigger unique default check " +
        "constraint auto_increment limit offset case when then else end asc desc use show describe truncate if " +
        "begin commit rollback grant revoke with rename to modify procedure function returns return declare " +
        "while do for each row before after exec call cascade temporary replace",
      types: "int integer bigint smallint tinyint mediumint decimal numeric float double real char varchar text " +
        "tinytext longtext date datetime timestamp time year boolean bool blob enum bit serial",
      constants: "null true false unknown",
      builtins: "count sum avg min max round floor ceil abs now concat length upper lower substring substr trim " +
        "coalesce ifnull nullif cast convert curdate curtime date_format datediff year month day left right replace " +
        "mod power sqrt rand row_number rank dense_rank over partition",
      comment: "--[^\\n]*|#[^\\n]*|/\\*[\\s\\S]*?\\*/", ci: true,
      nameAfter: "table:t view:t database:t schema:t into:t update:t join:t from:t index:t trigger:t"
    },
    js: {
      keywords: "async await break case catch class const continue debugger default delete do else export extends " +
        "finally for from function get if import in instanceof let new of return set static super switch throw try " +
        "typeof var void while with yield interface type enum implements public private protected readonly as",
      types: "string number boolean any unknown never object symbol bigint Array Object String Number Boolean Map Set " +
        "Promise Date RegExp Error",
      constants: "true false null undefined NaN Infinity this",
      builtins: "console log document window Math JSON fetch require module exports process parseInt parseFloat " +
        "setTimeout setInterval localStorage",
      comment: "//[^\\n]*|/\\*[\\s\\S]*?\\*/", quote: "`", key: ":",
      nameAfter: "class:t function:f extends:t"
    },
    css: {
      keywords: "important", types: "", constants: "inherit initial none auto", builtins: "",
      comment: "/\\*[\\s\\S]*?\\*/", decorator: "@[A-Za-z-]+", key: ":", dash: true
    },
    sh: {
      keywords: "if then else elif fi for while until do done case esac in function select time return exit break continue",
      constants: "true false",
      builtins: "echo cd ls export source read test mkdir rm cp mv grep cat sudo chmod chown curl wget git npm pip " +
        "python python3 java javac mvn gradle docker kubectl cmake make g++ gcc",
      comment: "#[^\\n]*", dash: true, decorator: "\\$\\{[^}\\n]*\\}|\\$[A-Za-z_]\\w*|\\$[0-9@#?*!$]"
    },
    yml: {
      keywords: "", constants: "true false null yes no on off True False None",
      comment: "#[^\\n]*|;[^\\n]*", key: ":=", dash: true
    },
    xml: {
      keywords: "", comment: "<!--[\\s\\S]*?-->", tag: "</?[A-Za-z_][\\w:.-]*|/?>", key: "=", dash: true
    },
    text: { keywords: "", comment: "(?!)" }
  };
  var EXT = {
    py: "py", pyw: "py",
    cpp: "cpp", cc: "cpp", cxx: "cpp", c: "cpp", h: "cpp", hpp: "cpp", hh: "cpp",
    java: "java", sql: "sql",
    js: "js", mjs: "js", ts: "js", jsx: "js", tsx: "js", json: "js",
    css: "css", sh: "sh", bash: "sh", yml: "yml", yaml: "yml", toml: "yml", ini: "yml", properties: "yml", conf: "yml",
    xml: "xml", xsd: "xml", txt: "text", log: "text"
  };

  // Turn the text lists above into lookup tables, once
  Object.keys(LANGS).forEach(function (name) {
    var L = LANGS[name];
    ["keywords", "types", "constants", "builtins"].forEach(function (k) { L[k] = set(L[k] || ""); });
    var after = {};
    (L.nameAfter || "").split(" ").forEach(function (item) {
      if (!item) return;
      var p = item.split(":"); after[p[0]] = p[1] || "t";
    });
    L.nameAfter = after;
    var q = "\"(?:\\\\.|[^\"\\\\\\n])*\"|'(?:\\\\.|[^'\\\\\\n])*'" + (L.quote ? "|`(?:\\\\.|[^`\\\\])*`" : "");
    L.re = new RegExp(
      "(" + L.comment + ")" +                                                                          // 1 comment
      "|(" + (L.triple ? "[rbfuRBFU]{0,2}(?:\"\"\"[\\s\\S]*?\"\"\"|'''[\\s\\S]*?''')" : "(?!)") + ")" + // 2 triple string
      "|(" + (L.prefix ? "(?:[rbfuRBFULu8]{0,2})" : "") + "(?:" + q + "))" +                            // 3 string
      "|(" + (L.decorator || "(?!)") + ")" +                                                           // 4 @name, $name
      "|(" + (L.pre ? "^[ \\t]*#[ \\t]*[A-Za-z_]+" : "(?!)") + ")" +                                   // 5 #include
      "|(" + (L.pre ? "<[A-Za-z_][\\w./]*>" : "(?!)") + ")" +                                          // 6 <iostream>
      "|(" + (L.tag || "(?!)") + ")" +                                                                 // 7 XML tag
      "|(\\b(?:0[xX][0-9a-fA-F]+|0[bB][01]+|\\d+\\.?\\d*(?:[eE][+-]?\\d+)?)[uUlLfF]*\\b)" +            // 8 number
      "|([A-Za-z_]" + (L.dash ? "[\\w-]*" : "\\w*") + ")", "gm");                                          // 9 word
  });

  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }

  // A token can run over several lines (comments, triple quotes), so each line gets its own span
  function span(cls, text) {
    return text.split("\n").map(function (part) {
      return part ? '<span class="' + cls + '">' + esc(part) + "</span>" : "";
    }).join("\n");
  }

  function highlight(src, lang) {
    var L = LANGS[lang], re = L.re, out = "", last = 0, prev = "", m;
    if (lang === "text") {       // plain text: no colours, only line numbers
      return src.split("\n").map(function (l) { return '<span class="py-line">' + esc(l) + "</span>"; }).join("\n");
    }
    re.lastIndex = 0;
    while ((m = re.exec(src))) {
      if (m[0] === "") { re.lastIndex++; continue; }
      if (/\S/.test(src.slice(last, m.index))) prev = "";    // something like ( or , came in between
      out += esc(src.slice(last, m.index));
      last = re.lastIndex;
      var t = m[0], isWord = false;
      if (m[1]) out += span("py-c", t);
      else if (m[2] || m[3]) out += span("py-s", t);
      else if (m[4] || m[5]) out += span("py-d", t);
      else if (m[6]) out += (prev === "#include" ? span("py-s", t) : esc(t));
      else if (m[7]) out += span("py-k", t);
      else if (m[8]) out += span("py-n", t);
      else {
        isWord = true;
        var w = L.ci ? t.toLowerCase() : t, cls = "", after = L.nameAfter[prev];
        if (after) cls = "py-" + after;
        else if (L.keywords[w]) cls = "py-k";
        else if (L.constants[w]) cls = "py-v";
        else if (L.types[w]) cls = "py-t";
        else if (L.builtins[w]) cls = "py-b";
        else if (src.charAt(last) === "(") cls = "py-f";
        else if (L.key && new RegExp("^[ \\t]*[" + L.key + "]").test(src.slice(last, last + 8))) cls = "py-b";
        out += cls ? span(cls, t) : esc(t);
        prev = w;
      }
      if (!isWord) prev = m[5] ? t.replace(/[ \t]/g, "") : "";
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

  // Link to the same file on GitHub: the repo link from the header + the file's path inside the site.
  // The site root comes from the theme's own config, so it works at any depth (also for a user site).
  function githubUrl(url) {
    var repo = document.querySelector("a.md-source");
    if (!repo) return null;
    var root = "/";
    try {
      var cfg = JSON.parse(document.getElementById("__config").textContent);
      root = new URL(cfg.base + "/", location.href).pathname;
    } catch (err) { root = location.pathname.split("/").slice(0, 2).join("/") + "/"; }
    var edit = document.querySelector('a[href*="/edit/"]');
    var branch = (edit && (edit.getAttribute("href").match(/\/edit\/([^/]+)\//) || [])[1]) || "main";
    var path = decodeURIComponent(url.pathname);
    return repo.href.replace(/\/$/, "") + "/blob/" + branch + "/" + path.slice(root.length);
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
    var url = new URL(a.href, location.href);
    var ext = (url.pathname.match(/\.([A-Za-z0-9]+)$/) || [])[1];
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
