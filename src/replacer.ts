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

/**
 * A function that returns a replacement string for an individual escape character (i.e. the character immediately
 * following a backslash character) represented by the specified Unicode `code` point, if any.
 *
 * If an empty string is returned, the escape sequence will be removed from the returned string. If either `null` or
 * `undefined` are returned, the escape sequence will be included in the returned string as-is.
 *
 * This function is only passed `u` if not part of a valid Unicode escape sequence.
 *
 * @param code The Unicode code unit to be potentially replaced.
 * @param char The Unicode character to be potentially replaced.
 * @return A replacement string for an escape sequence for `code` or `null` or `undefined` to retain the escape
 * sequence.
 */
export type Replacer = (
  code: number,
  char: string,
) => string | null | undefined;

/**
 * Returns a {@link Replacer} composed of the specified `replacers` that returns the replacement string returned from
 * the first {@link Replacer} to return a string, where possible.
 *
 * @example
 * const replacer = composeReplacer(
 *   replaceChars({ f: "\f", n: "\n", r: "\r", t: "\t" }),
 *   replaceUnescaped(),
 * );
 * unescapeUnicode("I\\t\\u2665\\tUnicode\\\\!", { replacer });
 * //=> "I	♥	Unicode\\!"
 * @param replacers The {@link Replacer} functions to be composed.
 * @return A {@link Replacer} composed of multiple `replacers`.
 */
export const composeReplacer =
  (...replacers: Replacer[]): Replacer =>
  (code, char) => {
    for (const replacer of replacers) {
      const replacement = replacer(code, char);
      if (typeof replacement === "string") {
        return replacement;
      }
    }
  };

/**
 * Returns a {@link Replacer} that always returns the specified `replacement`.
 *
 * @example
 * unescapeUnicode("I\\t\\u2665\\tUnicode!", { replacer: replaceConstant("?") });
 * //=> "I?♥?Unicode!"
 * @param replacement The replacement string to always be returned.
 * @return A {@link Replacer} that always returns `replacement`.
 */
export const replaceConstant =
  (replacement: string): Replacer =>
  () =>
    replacement;

/**
 * Returns a {@link Replacer} that returns the specified `replacement` string for the individual escape character (i.e.
 * the character immediately following a backslash character) provided.
 *
 * @example
 * unescapeUnicode("I\\t\\u2665\\tUnicode!", { replacer: replaceChar("t", "\t") });
 * //=> "I	♥	Unicode!"
 * @param char The individual escape character.
 * @param replacement The replacement string to be returned for `char`.
 * @return A {@link Replacer} that returns `replacement` string only for `char`.
 */
export const replaceChar = (char: string, replacement: string): Replacer => {
  return (_code, otherChar) => {
    if (otherChar === char) {
      return replacement;
    }
  };
};

/**
 * Returns a {@link Replacer} that returns replacement strings looked up from the specified `replacements`, where
 * possible.
 *
 * The keys within `replacements` are expected to be the individual escape characters (i.e. the character immediately
 * following a backslash character).
 *
 * @example Providing replacements in a map
 * const replacements = new Map([
 *   ["f", "\f"],
 *   ["n", "\n"],
 *   ["r", "\r"],
 *   ["t", "\t"],
 * ]);
 * unescapeUnicode("I\\t\\u2665\\tUnicode!", { replacer: replaceChars(replacements) });
 * //=> "I	♥	Unicode!"
 * @example Providing replacements in an object
 * const replacements = {
 *   f: "\f",
 *   n: "\n",
 *   r: "\r",
 *   t: "\t",
 * };
 * unescapeUnicode("I\\t\\u2665\\tUnicode!", { replacer: replaceChars(replacements) });
 * //=> "I	♥	Unicode!"
 * @param replacements A map/object containing individual escape characters mapped to their replacement strings.
 * @return A {@link Replacer} that returns replacement strings looked up from `replacements`.
 */
export const replaceChars = (
  replacements: Map<string, string> | Record<string, string>,
): Replacer => {
  if (replacements instanceof Map) {
    return (_code, char) => replacements.get(char);
  }

  return (_code, char) => replacements[char];
};

/**
 * Returns a {@link Replacer} that returns the specified `replacement` string for the Unicode code point representing
 * the individual escape character (i.e. the character immediately following a backslash character) provided.
 *
 * @example
 * unescapeUnicode("I\\t\\u2665\\tUnicode!", { replacer: replaceCode(0x0074, "\t") });
 * //=> "I	♥	Unicode!"
 * @param code The Unicode code point representing the individual escape character.
 * @param replacement The replacement string to be returned for `char`.
 * @return A {@link Replacer} that returns `replacement` string only for `code`.
 */
export const replaceCode = (code: number, replacement: string): Replacer => {
  return (otherCode) => {
    if (otherCode === code) {
      return replacement;
    }
  };
};

/**
 * Returns a {@link Replacer} that returns replacement strings looked up from the specified `replacements`, where
 * possible.
 *
 * The keys within `replacements` are expected to be Unicode code points representing the individual escape characters
 * (i.e. the character immediately following a backslash character).
 *
 * @example Providing replacements in a map
 * const replacements = new Map([
 *   [0x0066, "\f"],
 *   [0x006e, "\n"],
 *   [0x0072, "\r"],
 *   [0x0074, "\t"],
 * ]);
 * unescapeUnicode("I\\t\\u2665\\tUnicode!", { replacer: replaceCodes(replacements) });
 * //=> "I	♥	Unicode!"
 * @example Providing replacements in an object
 * const replacements = {
 *   0x0066: "\f",
 *   0x006e: "\n",
 *   0x0072: "\r",
 *   0x0074: "\t",
 * };
 * unescapeUnicode("I\\t\\u2665\\tUnicode!", { replacer: replaceCodes(replacements) });
 * //=> "I	♥	Unicode!"
 * @param replacements A map/object containing Unicode code points representing individual escape characters mapped to
 * their replacement strings.
 * @return A {@link Replacer} that returns replacement strings looked up from `replacements`.
 */
export const replaceCodes = (
  replacements: Map<number, string> | Record<number, string>,
): Replacer => {
  if (replacements instanceof Map) {
    return (code) => replacements.get(code);
  }

  return (code) => replacements[code];
};

/**
 * Returns a {@link Replacer} that always returns the individual escape character (i.e. the character immediately
 * following a backslash character) as the replacement string.
 *
 * @example
 * unescapeUnicode("I\\t\\u2665\\tUnicode!", { replacer: replaceUnescaped() });
 * //=> "It♥tUnicode!"
 * @return A {@link Replacer} that returns the individual escape character.
 */
export const replaceUnescaped = (): Replacer => (_code, char) => char;
