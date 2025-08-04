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
import { convert } from "../src/convert.js";

describe("convert", () => {
  describe("when unicode is zero", () => {
    Object.entries({
      0: 0,
      1: 1,
      2: 2,
      3: 3,
      4: 4,
      5: 5,
      6: 6,
      7: 7,
      8: 8,
      9: 9,
      a: 10,
      b: 11,
      c: 12,
      d: 13,
      e: 14,
      f: 15,
      A: 10,
      B: 11,
      C: 12,
      D: 13,
      E: 14,
      F: 15,
    }).forEach(([char, expected]) => {
      describe(`when character is a hexadecimal (${char})`, () => {
        it("should return Unicode code point for hexadecimal character", () => {
          const actual = convert(char, 0);

          assert.strictEqual(actual, expected);
        });

        describe("when unicode is not specified", () => {
          it("should return Unicode code point for hexadecimal character", () => {
            const actual = convert(char);

            assert.strictEqual(actual, expected);
          });
        });
      });
    });

    describe("when character is not a hexadecimal", () => {
      it("should return undefined", () => {
        const actual = convert("X", 0);

        assert.strictEqual(actual, undefined);
      });
    });
  });

  describe("when unicode greater than zero (4)", () => {
    Object.entries({
      0: 0x0040,
      1: 0x0041,
      2: 0x0042,
      3: 0x0043,
      4: 0x0044,
      5: 0x0045,
      6: 0x0046,
      7: 0x0047,
      8: 0x0048,
      9: 0x0049,
      a: 0x004a,
      b: 0x004b,
      c: 0x004c,
      d: 0x004d,
      e: 0x004e,
      f: 0x004f,
      A: 0x004a,
      B: 0x004b,
      C: 0x004c,
      D: 0x004d,
      E: 0x004e,
      F: 0x004f,
    }).forEach(([char, expected]) => {
      describe(`when character is a hexadecimal (${char})`, () => {
        it("should return recalculated Unicode code point for hexadecimal character", () => {
          const actual = convert(char, 4);

          assert.strictEqual(actual, expected);
        });
      });
    });

    describe("when character is not a hexadecimal", () => {
      it("should return undefined", () => {
        const actual = convert("X", 4);

        assert.strictEqual(actual, undefined);
      });
    });
  });
});
