import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const posts = new URL('../src/content/posts/', import.meta.url);
const postUrl = new URL('general/02-software-dark-factories.md', posts);

test('el artículo de prueba tiene una ruta pública y contenido sobre Software Dark Factories', () => {
  const post = readFileSync(postUrl, 'utf8');
  const [, frontmatter, body] = post.split(/^---\s*$/m);

  assert.match(frontmatter, /^slug: software-dark-factories$/m);
  assert.match(frontmatter, /^title: Software Dark Factories\b/m);
  assert.match(body, /^## .+/m);
  assert.match(body, /escenarios de aceptación/i);
});

test('la portada del artículo apunta a una imagen pública existente', () => {
  const post = readFileSync(postUrl, 'utf8');
  const [, frontmatter] = post.split(/^---\s*$/m);
  const image = frontmatter.match(/^img:\s+([\w.-]+)$/m)?.[1];

  assert.ok(image, 'El frontmatter debe indicar una imagen de portada');
  assert.ok(existsSync(new URL(`../public/assets/content/${image}`, import.meta.url)));
});
