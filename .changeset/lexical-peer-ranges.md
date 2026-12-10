---
'@mochinori/emoji': patch
'@mochinori/images': patch
---

[fix] Accept any Lexical from 0.53.0 on as a peer dependency, so apps on a newer Lexical can install the packages

Verify: install with a newer Lexical, such as 0.54.0, and check that npm reports no peer dependency conflict.
