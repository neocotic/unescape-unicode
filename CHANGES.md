## Version 0.3.0, 2025.08.04

* **Breaking Change:** Convert Unicode escapes within `input` parameter to their corresponding characters
  * Characters that are not part of Unicode escapes are included in the returned string as-is, including
    invalid or incomplete Unicode escapes (e.g. `\uxxxx`)
* **Breaking Change:** No longer throw an error if no valid Unicode escape is found in `input` parameter
* **Breaking Change:** Remove `start` 2nd optional parameter and always unescape all valid Unicode escapes within the 
  full range of `input` parameter
  * Caller is now responsible for slicing the `input` parameter beforehand, if desired
* **Breaking Change:** Add optional `options` 2nd parameter to support the following:
  * `replacer` - A function that returns a replacement string for an individual escape character represented by a
    specific Unicode code point, if any
* **Breaking Change:** Return empty string if `input` parameter is either `null` or `undefined`
* Explicitly add full support for converting characters within the Basic Multilingual Plane (BMP)
* Rewrite the entire codebase in TypeScript and support both ESM and CJS usage
* Improve documentation
* Improve the developer experience for contributors with better tooling
* Bump all dependencies to latest versions

## Version 0.2.0, 2018.11.09

* added package-lock.json file to enable "npm audit" [9bd6510](https://github.com/neocotic/escape-unicode/commit/9bd6510d44519eb5750b404170fb7cbbb1e231af)
* moved from !ninja to neocotic [a570131](https://github.com/neocotic/escape-unicode/commit/a570131e214198a9e846414ce7746c776c3b116d)
* modified CI to now target Node.js 8, 10, and 11 [0315b60](https://github.com/neocotic/escape-unicode/commit/0315b6003db5424ad7596438a32654131b442262)
* bumped devDependencies [6808784](https://github.com/neocotic/escape-unicode/commit/6808784a431a7ef01b73f9d4faa140c8390e369e)

## Version 0.1.0, 2018.01.25

* Initial release
