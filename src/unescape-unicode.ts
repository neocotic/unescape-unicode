/*
 * Copyright (C) 2025 neocotic
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

import { convert } from "./convert.js";
import type { Replacer } from "./replacer.js";

/**
 * The options that can be provided to {@link unescapeUnicode}.
 */
export interface Options {
  /**
   * A function that returns a replacement string for an individual escape character (i.e. the character immediately
   * following a backslash character) represented by a specific Unicode code point, if any.
   *
   * If an empty string is returned, the escape sequence will be removed from the returned string. If either `null` or
   * `undefined` are returned, the escape sequence will be included in the returned string as-is.
   *
   * This function is only passed `u` if not part of a valid Unicode escape sequence.
   *
   * If not specified, all non-Unicode escapes will be included in the returned string as-is.
   *
   * @see composeReplacer
   * @see replaceConstant
   * @see replaceChar
   * @see replaceChars
   * @see replaceCode
   * @see replaceCodes
   * @see replaceUnescaped
   */
  replacer?: Replacer;
}

/**
 * Converts Unicode escapes within `input` to their corresponding characters.
 *
 * Characters that are not part of Unicode escapes are included in the returned string as-is. This includes invalid or
 * incomplete Unicode escapes (e.g. `\uxxxx`) and any other unrelated escape sequences (e.g. `\t`). This can be
 * controlled by specifying {@link Options#replacer}.
 *
 * Characters within the Basic Multilingual Plane (BMP) as well as surrogate pairs for characters outside BMP are
 * supported.
 *
 * @example Unescape all Unicode escapes
 * unescapeUnicode("I \\u2665 Unicode!");
 * //=> "I ♥ Unicode!"
 * @example Unescape all Unicode escapes and tab escapes
 * unescapeUnicode("I\\t\\u2665\\tUnicode!", { replacer: replaceChars({ f: "\f", n: "\n", r: "\r", t: "\t" }) });
 * //=> "I	♥	Unicode!"
 * @example Unescape all Unicode escapes for characters outside BMP
 * unescapeUnicode("\\ud842\\udfb7\\ud842\\udfbe");
 * //=> "𠮷𠮾"
 * @param input The string containing the Unicode escapes to be converted.
 * @param options The options to be used.
 * @return A copy of `input` with the Unicode escapes replaced with their corresponding characters.
 */
export const unescapeUnicode = (
  input: string,
  options: Options = {},
): string => {
  if (!input) {
    return "";
  }

  const { replacer } = options;
  let buffer = "";
  let output = "";
  let unicode: number | undefined = undefined;

  const flushBuffer = (char: string) => {
    buffer += char;

    if (buffer.length > 1) {
      const code = buffer.codePointAt(1)!;
      const replacement = replacer?.(code, String.fromCodePoint(code));
      if (typeof replacement === "string") {
        output += replacement + buffer.slice(2);
      } else {
        output += buffer;
      }
    }

    buffer = "";
  };

  for (const char of input) {
    switch (buffer.length) {
      case 0:
        if (char === "\\") {
          buffer = char;
        } else {
          output += char;
        }
        break;
      case 1:
        if (char === "u") {
          buffer += char;
          unicode = 0;
        } else {
          flushBuffer(char);
        }
        break;
      case 2:
      case 3:
      case 4: {
        unicode = convert(char, unicode);
        if (unicode !== undefined) {
          buffer += char;
        } else {
          flushBuffer(char);
        }
        break;
      }
      case 5: {
        unicode = convert(char, unicode);
        if (unicode !== undefined) {
          output += String.fromCharCode(unicode);
          buffer = "";
          unicode = undefined;
        } else {
          flushBuffer(char);
        }
        break;
      }
    }
  }

  flushBuffer("");

  return output;
};
