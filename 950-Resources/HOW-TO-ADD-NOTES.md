# How to add new notes

1. Learned something new? Find its **topic** in the topic table on the [home page](../README.md), wherever you learned it.
2. Add it to that topic's `README.md` in the right section. If a section already covers it, extend that section; don't write a second copy.
3. Put runnable examples (`.cpp`) directly in the topic folder, next to its `README.md`, and diagrams in `images/`. List new code files under **Code Files**.
4. Add where you learned it under the topic's **Sources** section.
5. New topic? Create a folder with a number between its neighbours (for example `235-Multithreading`), then add it to the topic table in [README.md](../README.md) and to `nav` in `mkdocs.yml`.

## Open code files in a popup on the website

Click a link to a code file (`.cpp`, `.java`, `.py`, `.sql`, `.js`, `.json`, `.sh`, `.yml`, `.xml`, `.txt` ...) and the code opens in a popup with colours and line numbers, instead of downloading the file.

- It is the same in every notes repo: `assets/javascripts/code-popup.js` and `assets/stylesheets/code-popup.css`. Don't change them in one repo only.
- To show a code file, link it with a normal link in the README: `[app.py](app.py)`. The publish workflow must not leave that file out of the website.
- New repo? Copy the two files, then add them to `mkdocs.yml` and keep `repo_url` set (it is used for the **GitHub** button in the popup):

```yaml
extra_css:
  - assets/stylesheets/code-popup.css
extra_javascript:
  - assets/javascripts/code-popup.js
```

- New file type? Add it to `LANGS` and `EXT` at the top of `code-popup.js`, then copy the file to every repo so they stay the same. Other file types open as normal links. `.html` is left out on purpose, because those links are real pages.
