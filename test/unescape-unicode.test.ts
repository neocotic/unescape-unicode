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

import * as assert from "node:assert";
import { describe, it } from "node:test";
import { replaceChars } from "../src/replacer.js";
import { unescapeUnicode } from "../src/unescape-unicode.js";

describe("unescapeUnicode", () => {
  [
    {
      description: "when input contains no Unicode escapes",
      test: "should return a copy of input",
      input: "I ♥ Unicode!",
      expected: "I ♥ Unicode!",
    },
    {
      description: "when input contains only Unicode escapes",
      test: "should convert Unicode escapes to corresponding characters",
      input:
        "\\u0049\\u0020\\u2665\\u0020\\u0055\\u006e\\u0069\\u0063\\u006f\\u0064\\u0065\\u0021",
      expected: "I ♥ Unicode!",
    },
    {
      description: "when input contains a Unicode escape",
      test: "should convert Unicode escape to corresponding character",
      input: "I \\u2665 Unicode!",
      expected: "I ♥ Unicode!",
    },
    {
      description: "when input contains a Unicode escape at start",
      test: "should convert Unicode escape to corresponding character",
      input: "\\u2665 Unicode",
      expected: "♥ Unicode",
    },
    {
      description: "when input contains a Unicode escape at end",
      test: "should convert Unicode escape to corresponding character",
      input: "Unicode \\u2665",
      expected: "Unicode ♥",
    },
    {
      description: "when input contains only a Unicode escape",
      test: "should convert Unicode escape to corresponding character",
      input: "\\u2665",
      expected: "♥",
    },
    {
      description:
        "when input contains only Unicode escapes for characters outside BMP",
      test: "should convert Unicode escapes to corresponding characters",
      input: "\\ud842\\udfb7\\ud842\\udfbe",
      expected: "𠮷𠮾",
    },
    {
      description: "when input contains other escapes",
      test: "should only convert Unicode escapes to corresponding characters and ignore other escapes",
      input: "I\\t\\u2665\\tUnicode!",
      expected: "I\\t♥\\tUnicode!",
    },
    {
      description: "when input contains only other escape",
      test: "should return a copy of input",
      input: "\\n",
      expected: "\\n",
    },
    {
      description: "when input contains other escape at start",
      test: "should only convert Unicode escapes to corresponding characters and ignore other escape",
      input: "\\nI \\u2665 Unicode!",
      expected: "\\nI ♥ Unicode!",
    },
    {
      description: "when input contains other escape at end",
      test: "should only convert Unicode escapes to corresponding characters and ignore other escape",
      input: "I \\u2665 Unicode!\\n",
      expected: "I ♥ Unicode!\\n",
    },
    {
      description: "when input contains unused escape character",
      test: "should only convert Unicode escapes to corresponding characters and ignore unused escape character",
      input: "I \\u2665 Unicode\\!",
      expected: "I ♥ Unicode\\!",
    },
    {
      description: "when input contains only unused escape character",
      test: "should strip unused escape character and return an empty string",
      input: "\\",
      expected: "",
    },
    {
      description: "when input contains unused escape character at start",
      test: "should only convert Unicode escapes to corresponding characters and ignore unused escape character",
      input: "\\I \\u2665 Unicode!",
      expected: "\\I ♥ Unicode!",
    },
    {
      description: "when input contains unused escape character at end",
      test: "should only convert Unicode escapes to corresponding characters and strip unused escape character",
      input: "I \\u2665 Unicode!\\",
      expected: "I ♥ Unicode!",
    },
    {
      description: "when input contains escaped backslash",
      test: "should only convert Unicode escapes to corresponding characters and ignore escaped backslash",
      input: "I\\\\\\u2665\\\\Unicode!",
      expected: "I\\\\♥\\\\Unicode!",
    },
    {
      description: "when input contains only escaped backslash",
      test: "should return a copy of input",
      input: "\\\\",
      expected: "\\\\",
    },
    {
      description: "when input contains escaped backslash at start",
      test: "should only convert Unicode escapes to corresponding characters and ignore escaped backslash",
      input: "\\\\I \\u2665 Unicode!",
      expected: "\\\\I ♥ Unicode!",
    },
    {
      description: "when input contains escaped backslash at end",
      test: "should only convert Unicode escapes to corresponding characters and ignore escaped backslash",
      input: "I \\u2665 Unicode!\\\\",
      expected: "I ♥ Unicode!\\\\",
    },
    {
      description: "when input contains incomplete Unicode escape (\\u)",
      test: "should only convert complete Unicode escapes to corresponding characters and ignore incomplete Unicode escape",
      input: "I \\u2665 \\unicode!",
      expected: "I ♥ \\unicode!",
    },
    {
      description:
        "when input contains incomplete Unicode escape (\\u) at start",
      test: "should only convert complete Unicode escapes to corresponding characters and ignore incomplete Unicode escape",
      input: "\\u \\u2665 Unicode!",
      expected: "\\u ♥ Unicode!",
    },
    {
      description: "when input contains incomplete Unicode escape (\\u) at end",
      test: "should only convert complete Unicode escapes to corresponding characters and ignore incomplete Unicode escape",
      input: "I \\u2665 Unicode\\u",
      expected: "I ♥ Unicode\\u",
    },
    {
      description: "when input contains incomplete Unicode escape (\\uN)",
      test: "should only convert complete Unicode escapes to corresponding characters and ignore incomplete Unicode escape",
      input: "I \\u2665 \\u0nicode!",
      expected: "I ♥ \\u0nicode!",
    },
    {
      description:
        "when input contains incomplete Unicode escape (\\uN) at start",
      test: "should only convert complete Unicode escapes to corresponding characters and ignore incomplete Unicode escape",
      input: "\\u0 \\u2665 Unicode!",
      expected: "\\u0 ♥ Unicode!",
    },
    {
      description:
        "when input contains incomplete Unicode escape (\\uN) at end",
      test: "should only convert complete Unicode escapes to corresponding characters and ignore incomplete Unicode escape",
      input: "I \\u2665 Unicode\\u0",
      expected: "I ♥ Unicode\\u0",
    },
    {
      description: "when input contains incomplete Unicode escape (\\uNN)",
      test: "should only convert complete Unicode escapes to corresponding characters and ignore incomplete Unicode escape",
      input: "I \\u2665 \\u00nicode!",
      expected: "I ♥ \\u00nicode!",
    },
    {
      description:
        "when input contains incomplete Unicode escape (\\uNN) at start",
      test: "should only convert complete Unicode escapes to corresponding characters and ignore incomplete Unicode escape",
      input: "\\u00 \\u2665 Unicode!",
      expected: "\\u00 ♥ Unicode!",
    },
    {
      description:
        "when input contains incomplete Unicode escape (\\uNN) at end",
      test: "should only convert complete Unicode escapes to corresponding characters and ignore incomplete Unicode escape",
      input: "I \\u2665 Unicode\\u00",
      expected: "I ♥ Unicode\\u00",
    },
    {
      description: "when input contains incomplete Unicode escape (\\uNNN)",
      test: "should only convert complete Unicode escapes to corresponding characters and ignore incomplete Unicode escape",
      input: "I \\u2665 \\u005nicode!",
      expected: "I ♥ \\u005nicode!",
    },
    {
      description:
        "when input contains incomplete Unicode escape (\\uNNN) at start",
      test: "should only convert complete Unicode escapes to corresponding characters and ignore incomplete Unicode escape",
      input: "\\u004 \\u2665 Unicode!",
      expected: "\\u004 ♥ Unicode!",
    },
    {
      description:
        "when input contains incomplete Unicode escape (\\uNNN) at end",
      test: "should only convert complete Unicode escapes to corresponding characters and ignore incomplete Unicode escape",
      input: "I \\u2665 Unicode\\u002",
      expected: "I ♥ Unicode\\u002",
    },
    {
      description:
        "when input contains hexadecimal character immediately after Unicode escape",
      test: "should convert Unicode escapes to corresponding characters",
      input: "I \\u26650 Unicode\\u002",
      expected: "I ♥0 Unicode\\u002",
    },
    {
      description: "when input is empty",
      test: "should return an empty string",
      input: "",
      expected: "",
    },
  ].forEach(({ description, test, input, expected }) => {
    describe(description, () => {
      it(test, () => {
        const actual = unescapeUnicode(input);

        assert.strictEqual(actual, expected);
      });
    });
  });

  describe("when replacer option is specified", () => {
    describe("when replacer option returns replacement string", () => {
      [
        {
          description: "when input contains escape handled by replacer option",
          test: "should convert Unicode escapes and replaced escapes to corresponding characters and ignore other escapes",
          input: "I\\t\\u2665\\tUnicode\\n!",
          replacements: { t: "\t" },
          expected: "I\t♥\tUnicode\\n!",
        },
        {
          description:
            "when input contains escape handled by replacer option at start",
          test: "should convert Unicode escapes and replaced escapes to corresponding characters and ignore other escapes",
          input: "\\tI \\u2665 Unicode\\n!",
          replacements: { t: "\t" },
          expected: "\tI ♥ Unicode\\n!",
        },
        {
          description: "when input contains escape handled by replacer at end",
          test: "should convert Unicode escapes and replaced escapes to corresponding characters and ignore other escapes",
          input: "I \\u2665 Unicode\\n!\\t",
          replacements: { t: "\t" },
          expected: "I ♥ Unicode\\n!\t",
        },
        {
          description:
            'when input contains incomplete Unicode escape and "u" escape handled by replacer (\\u)',
          test: "should only convert complete Unicode escapes and replaced escapes to corresponding characters",
          input: "I \\u2665 \\unicode!",
          replacements: { u: "u" },
          expected: "I ♥ unicode!",
        },
        {
          description:
            'when input contains incomplete Unicode escape and "u" escape handled by replacer (\\u) at start',
          test: "should only convert complete Unicode escapes and replaced escapes to corresponding characters",
          input: "\\u \\u2665 Unicode!",
          replacements: { u: "u" },
          expected: "u ♥ Unicode!",
        },
        {
          description:
            'when input contains incomplete Unicode escape and "u" escape handled by replacer (\\u) at end',
          test: "should only convert complete Unicode escapes and replaced escapes to corresponding characters",
          input: "I \\u2665 Unicode\\u",
          replacements: { u: "u" },
          expected: "I ♥ Unicodeu",
        },
        {
          description:
            'when input contains incomplete Unicode escape and "u" escape handled by replacer (\\uN)',
          test: "should only convert complete Unicode escapes and replaced escapes to corresponding characters",
          input: "I \\u2665 \\u0nicode!",
          replacements: { u: "u" },
          expected: "I ♥ u0nicode!",
        },
        {
          description:
            'when input contains incomplete Unicode escape and "u" escape handled by replacer (\\uN) at start',
          test: "should only convert complete Unicode escapes and replaced escapes to corresponding characters",
          input: "\\u0 \\u2665 Unicode!",
          replacements: { u: "u" },
          expected: "u0 ♥ Unicode!",
        },
        {
          description:
            'when input contains incomplete Unicode escape and "u" escape handled by replacer (\\uN) at end',
          test: "should only convert complete Unicode escapes and replaced escapes to corresponding characters",
          input: "I \\u2665 Unicode\\u0",
          replacements: { u: "u" },
          expected: "I ♥ Unicodeu0",
        },
        {
          description:
            'when input contains incomplete Unicode escape and "u" escape handled by replacer (\\uNN)',
          test: "should only convert complete Unicode escapes and replaced escapes to corresponding characters",
          input: "I \\u2665 \\u00nicode!",
          replacements: { u: "u" },
          expected: "I ♥ u00nicode!",
        },
        {
          description:
            'when input contains incomplete Unicode escape and "u" escape handled by replacer (\\uNN) at start',
          test: "should only convert complete Unicode escapes and replaced escapes to corresponding characters",
          input: "\\u00 \\u2665 Unicode!",
          replacements: { u: "u" },
          expected: "u00 ♥ Unicode!",
        },
        {
          description:
            'when input contains incomplete Unicode escape and "u" escape handled by replacer (\\uNN) at end',
          test: "should only convert complete Unicode escapes and replaced escapes to corresponding characters",
          input: "I \\u2665 Unicode\\u00",
          replacements: { u: "u" },
          expected: "I ♥ Unicodeu00",
        },
        {
          description:
            'when input contains incomplete Unicode escape and "u" escape handled by replacer (\\uNNN)',
          test: "should only convert complete Unicode escapes and replaced escapes to corresponding characters",
          input: "I \\u2665 \\u005nicode!",
          replacements: { u: "u" },
          expected: "I ♥ u005nicode!",
        },
        {
          description:
            'when input contains incomplete Unicode escape and "u" escape handled by replacer (\\uNNN) at start',
          test: "should only convert complete Unicode escapes and replaced escapes to corresponding characters",
          input: "\\u004 \\u2665 Unicode!",
          replacements: { u: "u" },
          expected: "u004 ♥ Unicode!",
        },
        {
          description:
            'when input contains incomplete Unicode escape and "u" escape handled by replacer (\\uNNN) at end',
          test: "should only convert complete Unicode escapes and replaced escapes to corresponding characters",
          input: "I \\u2665 Unicode\\u002",
          replacements: { u: "u" },
          expected: "I ♥ Unicodeu002",
        },
      ].forEach(({ description, test, input, replacements, expected }) => {
        describe(description, () => {
          it(test, () => {
            const replacer = replaceChars(
              replacements as unknown as Record<string, string>,
            );
            const actual = unescapeUnicode(input, { replacer });

            assert.strictEqual(actual, expected);
          });
        });
      });
    });

    describe("when replacer option returns null", () => {
      it("should convert Unicode escapes to corresponding characters and ignore other escapes", () => {
        const replacer = () => null;
        const expected = "I\\t♥\\tUnicode!";
        const actual = unescapeUnicode("I\\t\\u2665\\tUnicode!", { replacer });

        assert.strictEqual(actual, expected);
      });
    });

    describe("when replacer option returns undefined", () => {
      it("should convert Unicode escapes to corresponding characters and ignore other escapes", () => {
        const replacer = () => undefined;
        const expected = "I\\t♥\\tUnicode!";
        const actual = unescapeUnicode("I\\t\\u2665\\tUnicode!", { replacer });

        assert.strictEqual(actual, expected);
      });
    });
  });
});
