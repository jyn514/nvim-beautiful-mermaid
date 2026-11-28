import { describe, expect, test } from 'bun:test';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const renderer = fileURLToPath(new URL('../scripts/renderer.js', import.meta.url));

function render(options) {
  const result = spawnSync(process.execPath, [renderer], {
    input: JSON.stringify({
      format: 'svg',
      text: 'flowchart LR\nA --> B',
      options,
    }),
    encoding: 'utf8',
  });

  expect(result.status).toBe(0);
  return JSON.parse(result.stdout).output;
}

describe('SVG backgrounds', () => {
  test('opaque output paints the complete canvas with the configured background', () => {
    const svg = render({ bg: '#123456', transparent: false });

    expect(svg).toMatch(
      /<svg\b[^>]*><rect data-beautiful-mermaid-background="true" width="100%" height="100%" fill="#123456"\/>/,
    );
  });

  test('transparent output leaves the canvas transparent', () => {
    const svg = render({ bg: '#123456', transparent: true });

    expect(svg).not.toContain('data-beautiful-mermaid-background');
  });
});
