import { describe, expect, it } from 'vitest';
import { imageDimensions } from '../src/domain/image-dimensions';
import { jpeg, webpExtended, webpLossless, webpLossy } from './support/synthetic';

const SOI = [0xff, 0xd8];
const be16 = (n: number) => [n >> 8, n & 0xff];
// A frame header with a few bytes after it, so that a parser needing ten bytes ahead can read it.
const frame = (marker = 0xc0, length = 17, height = 16, width = 32) => [
  0xff,
  marker,
  ...be16(length),
  8,
  ...be16(height),
  ...be16(width),
  0,
  0,
  0,
];
const jpegOf = (...parts: number[][]) => new Uint8Array(parts.flat());
const JPEG_16X32 = { format: 'image/jpeg', width: 32, height: 16 };
const edited = (bytes: Uint8Array, edits: Record<number, number>) => {
  const copy = new Uint8Array(bytes);
  for (const [at, value] of Object.entries(edits)) copy[Number(at)] = value;
  return copy;
};

describe('imageDimensions', () => {
  it('reads a JPEG frame size past other segments', () => {
    expect(imageDimensions(jpeg(1176, 1568, 'DOCUMENTO FICTICIO'))).toEqual({
      format: 'image/jpeg',
      width: 1176,
      height: 1568,
    });
  });

  it.each([
    ['lossy', webpLossy(1200, 900), 1200, 900],
    ['lossless', webpLossless(1200, 900), 1200, 900],
    ['extended', webpExtended(1200, 900), 1200, 900],
    ['lossless and tall', webpLossless(100, 1200), 100, 1200],
    ['extended and wider than 16 bits', webpExtended(65_537, 100_000), 65_537, 100_000],
  ])('reads a %s WebP size', (_, bytes, width, height) => {
    expect(imageDimensions(bytes)).toEqual({ format: 'image/webp', width, height });
  });

  it.each([
    ['a frame of the baseline kind', jpegOf(SOI, frame(0xc0))],
    ['a frame of the progressive kind', jpegOf(SOI, frame(0xc2))],
    ['the last frame kind', jpegOf(SOI, frame(0xcf))],
    ['a frame of length two', jpegOf(SOI, frame(0xc0, 2))],
    ['a frame after a fill byte', jpegOf(SOI, [0xff], frame())],
    ['a frame after a restart marker', jpegOf(SOI, [0xff, 0xd0], frame())],
    ['a frame after the last restart marker', jpegOf(SOI, [0xff, 0xd7], frame())],
    ['a frame after a second start marker', jpegOf(SOI, [0xff, 0xd8], frame())],
    ['a frame after a temporary marker', jpegOf(SOI, [0xff, 0x01], frame())],
    ['a frame after a Huffman table', jpegOf(SOI, [0xff, 0xc4, 0, 6, 1, 2, 3, 4], frame())],
    ['a frame after a JPEG extension', jpegOf(SOI, [0xff, 0xc8, 0, 6, 1, 2, 3, 4], frame())],
    ['a frame after an arithmetic table', jpegOf(SOI, [0xff, 0xcc, 0, 6, 1, 2, 3, 4], frame())],
    ['a frame after a reserved marker', jpegOf(SOI, [0xff, 0xb0, 0, 6, 1, 2, 3, 4], frame())],
    ['a frame after a quantisation table', jpegOf(SOI, [0xff, 0xdb, 0, 6, 1, 2, 3, 4], frame())],
    ['a frame with the fewest bytes after it', jpegOf(SOI, frame().slice(0, 10))],
  ])('reads a JPEG size past %s', (_, bytes) => {
    expect(imageDimensions(bytes)).toEqual(JPEG_16X32);
  });

  it.each([
    ['a frame cut off a byte too soon', jpegOf(SOI, frame().slice(0, 9))],
    ['a byte that is no marker', jpegOf(SOI, [0x00], frame())],
    ['the end of the image', jpegOf(SOI, [0xff, 0xd9, 0, 2], frame())],
    ['the start of the scan', jpegOf(SOI, [0xff, 0xda, 0, 2], frame())],
    ['a frame of length one', jpegOf(SOI, frame(0xc0, 1))],
    ['a frame with no width', jpegOf(SOI, frame(0xc0, 17, 16, 0))],
    ['a frame with no height', jpegOf(SOI, frame(0xc0, 17, 0, 32))],
    ['a frame with neither', jpegOf(SOI, frame(0xc0, 17, 0, 0))],
    ['a JPEG that starts with a wrong byte', jpegOf([0x00, 0xd8], frame())],
    ['a JPEG that starts with a wrong marker', jpegOf([0xff, 0x00], frame())],
  ])('returns null for %s', (_, bytes) => {
    expect(imageDimensions(bytes)).toBeNull();
  });

  it.each([
    ['empty', new Uint8Array()],
    ['PNG', new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])],
    ['truncated JPEG', jpeg(800, 600).subarray(0, 30)],
    [
      'RIFF that is not WebP',
      new TextEncoder().encode('RIFF\x10\x00\x00\x00WAVEfmt                    '),
    ],
    ['a WebP header one byte short', webpLossy(1200, 900).subarray(0, 29)],
    ['a WebP that does not start with RIFF', edited(webpLossy(1200, 900), { 0: 0x58 })],
    ['a RIFF whose form is not WebP', edited(webpLossy(1200, 900), { 11: 0x51 })],
    ['a WebP chunk of an unknown kind', edited(webpLossy(1200, 900), { 12: 0x58 })],
    ['a lossless WebP without its signature', edited(webpLossless(100, 100), { 20: 0 })],
    ['a lossy WebP with no width', webpLossy(0, 900)],
    ['a lossy WebP with no height', webpLossy(1200, 0)],
  ])('returns null for %s', (_, bytes) => {
    expect(imageDimensions(bytes)).toBeNull();
  });
});
