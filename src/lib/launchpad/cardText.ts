import { readFile } from "fs/promises";
import path from "path";
import { parse, type Font } from "opentype.js";

export interface CardFonts {
  display: Font;
  regular: Font;
  semibold: Font;
  bold: Font;
  mono: Font;
}

export interface TextPathOptions {
  x: number;
  y: number;
  fontSize: number;
  fill: string;
  anchor?: "start" | "middle" | "end";
  letterSpacing?: number;
  opacity?: number;
}

let cachedFonts: Promise<CardFonts> | null = null;

async function loadFont(fileName: string) {
  const buffer = await readFile(path.join(process.cwd(), "public", "fonts", "launchpad", fileName));
  const arrayBuffer = buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength);
  return parse(arrayBuffer);
}

export function getCardFonts() {
  if (!cachedFonts) {
    cachedFonts = Promise.all([
      loadFont("DMSerifDisplay-Regular.ttf"),
      loadFont("Poppins-Regular.ttf"),
      loadFont("Poppins-SemiBold.ttf"),
      loadFont("Poppins-Bold.ttf"),
      loadFont("IBMPlexMono-SemiBold.ttf"),
    ]).then(([display, regular, semibold, bold, mono]) => ({
      display,
      regular,
      semibold,
      bold,
      mono,
    }));
  }
  return cachedFonts;
}

export function measureText(font: Font, text: string, fontSize: number, letterSpacing = 0) {
  const base = font.getAdvanceWidth(text, fontSize, { kerning: true });
  if (!letterSpacing) return base;
  const characters = Array.from(text).length;
  return base + Math.max(0, characters - 1) * letterSpacing;
}

export function truncateText(font: Font, text: string, fontSize: number, maxWidth: number) {
  if (measureText(font, text, fontSize) <= maxWidth) return text;
  const characters = Array.from(text);
  while (characters.length > 0 && measureText(font, `${characters.join("").trimEnd()}…`, fontSize) > maxWidth) {
    characters.pop();
  }
  return `${characters.join("").trimEnd()}…`;
}

export function fitText(font: Font, text: string, fontSize: number, maxWidth: number) {
  if (measureText(font, text, fontSize) <= maxWidth) return { text, fontSize };
  let size = fontSize;
  while (size > 12 && measureText(font, text, size) > maxWidth) {
    size -= 1;
  }
  return {
    text: size > 12 ? text : truncateText(font, text, size, maxWidth),
    fontSize: size,
  };
}

export function wrapText(
  font: Font,
  text: string,
  fontSize: number,
  maxWidth: number,
  maxLines = 3,
) {
  const words = text.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (measureText(font, candidate, fontSize) <= maxWidth) {
      current = candidate;
      continue;
    }
    if (current) lines.push(current);

    if (measureText(font, word, fontSize) <= maxWidth) {
      current = word;
      continue;
    }

    let chunk = "";
    for (const character of Array.from(word)) {
      if (chunk && measureText(font, `${chunk}${character}`, fontSize) > maxWidth) {
        lines.push(chunk);
        chunk = character;
      } else {
        chunk += character;
      }
    }
    current = chunk;
  }
  if (current) lines.push(current);

  if (lines.length <= maxLines) return lines;

  const trimmed = lines.slice(0, maxLines);
  trimmed[maxLines - 1] = truncateText(font, `${trimmed[maxLines - 1]}…`, fontSize, maxWidth);
  return trimmed;
}

export function textToPath(font: Font, text: string, options: TextPathOptions) {
  const { x, y, fontSize, fill, anchor = "start", letterSpacing = 0, opacity } = options;
  if (!text) return "";

  const width = measureText(font, text, fontSize, letterSpacing);
  let cursor = x;
  if (anchor === "middle") cursor -= width / 2;
  if (anchor === "end") cursor -= width;

  let pathData = "";
  if (!letterSpacing) {
    pathData = font.getPath(text, cursor, y, fontSize, { kerning: true }).toPathData(2);
  } else {
    for (const character of Array.from(text)) {
      pathData += font.getPath(character, cursor, y, fontSize, { kerning: false }).toPathData(2);
      cursor += font.getAdvanceWidth(character, fontSize, { kerning: false }) + letterSpacing;
    }
  }

  if (!pathData) return "";
  return `<path d="${pathData}" fill="${fill}"${opacity !== undefined ? ` fill-opacity="${opacity}"` : ""} />`;
}
