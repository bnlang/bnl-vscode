# Changelog

## [4.0.0] — 2027-01-01

The first release, for bnl 4.0.0.

- Highlighting: English and Bangla keywords, Bangla names and digits, strings with `{...}`
  values and formats, raw strings, attributes, nested block comments.
- Suggestions: keywords, types and library names in English and Bangla, with roman typing for
  Bangla (`jodi` → `যদি`); module functions after `fs.` / `text.` / ...; the methods of
  `string`, `List` and `Map` after `.`; modules after `import`; names used in the file.
- Hover: keyword spellings in both languages; library signatures with their other name.
- Snippets, in English and Bangla.
- Errors while typing: `bnl check` on the editor's text, shown as problems with the compiler's
  notes and help (setting `bnl.errors`: typing, save, off).
- Format Document with `bnl fmt`; `bnl.formatOnSave`.
- Outline: functions, types, interfaces, `implement` blocks and constants.
- Run and Debug buttons; test buttons above `@test` / `@পরীক্ষা` functions;
  *Bnlang: Run Tests in File*.
- *Bnlang: Translate File to Bangla / English* (`bnl translate --write`).
- bnl.toml: suggestions for `[package]`, `[dependencies]`, `[tools]` and `[[native.TARGET]]`.
