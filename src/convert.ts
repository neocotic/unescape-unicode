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
 * Recalculates a Unicode code point using that of a hexadecimal character.
 *
 * @param code The Unicode code point for the hexadecimal character.
 * @param unicode The existing Unicode code point being converted.
 * @return
 */
type Converter = (code: number, unicode: number) => number;

/**
 * Returns a mapping containing each character in the sets provided to their corresponding converter.
 *
 * @param charSetConverters The character sets and their corresponding converters to be mapped.
 * @return A mapping of characters to their corresponding hexadecimal converters.
 */
const createConverters = (
  charSetConverters: [string, Converter][],
): Readonly<Record<string, Converter>> =>
  charSetConverters.reduce(
    (acc, [characters, parser]) => {
      for (const character of characters) {
        acc[character] = parser;
      }

      return acc;
    },
    {} as Record<string, Converter>,
  );

/**
 * A mapping of converters for valid characters found within the hexadecimal segment of a Unicode escape.
 *
 * This map is used for hash lookup performance.
 */
const converters = createConverters([
  [
    "0123456789",
    (code: number, unicode: number): number => (unicode << 4) + code - 0x30,
  ],
  [
    "ABCDEF",
    (code: number, unicode: number): number =>
      (unicode << 4) + 10 + code - 0x41,
  ],
  [
    "abcdef",
    (code: number, unicode: number): number =>
      (unicode << 4) + 10 + code - 0x61,
  ],
]);

/**
 * Attempts to convert the specified Unicode character to a hexadecimal value and return a recalculation of the
 * `unicode` code point provided.
 *
 * If `char` does not represent a hexadecimal value, `undefined` is returned.
 *
 * @example
 * 0x004c === "004c".split("").reduce((code, char) => convert(char, code), 0);
 * //=> true
 * @param char The Unicode character to convert to a hexadecimal value, where possible.
 * @param unicode The current Unicode code unit to be recalculated using the converted hexadecimal value, where
 * possible.
 * @return The recalculated Unicode code point if `char` represents a hexadecimal value, otherwise `undefined`.
 */
export const convert = (
  char: string,
  unicode: number = 0,
): number | undefined => {
  const converter = converters[char];

  return converter ? converter(char.charCodeAt(0), unicode) : undefined;
};
