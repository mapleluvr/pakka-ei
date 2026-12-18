import { TextDecoder } from 'node:util';
export const VERSION = 1;
export const MAX_FRAME = 64 * 1024 * 1024;
export const ok = (value) => ({ ok: true, value });
export const failure = (code, message) => ({ ok: false, error: { code, message } });
export function frames(consume, maxBytes = MAX_FRAME) {
  let parts = [],
    length = 0;
  return {
    push(chunk) {
      for (let start = 0; start < chunk.length; ) {
        const newline = chunk.indexOf(10, start),
          end = newline < 0 ? chunk.length : newline;
        const part = chunk.subarray(start, end);
        length += part.length;
        if (length > maxBytes) throw new Error('Protocol frame exceeds limit');
        parts.push(part);
        if (newline >= 0) {
          const bytes = parts.length === 1 ? parts[0] : Buffer.concat(parts, length);
          let value;
          try {
            value = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
          } catch {
            throw new Error('Invalid protocol frame');
          }
          parts = [];
          length = 0;
          consume(value);
        }
        start = end + 1;
      }
    },
    end() {
      if (length) throw new Error('Incomplete protocol frame');
    },
  };
}
export function encode(value) {
  const frame = Buffer.from(JSON.stringify(value) + '\n');
  if (frame.length - 1 > MAX_FRAME) throw new Error('Protocol frame exceeds limit');
  return frame;
}
