// Publishes the scripts that live in a challenge's folder, unchanged, at
// /js/challenges/<challenge>/<file>. Example:
//   src/content/challenges/03-geheime-code/caesar.js -> /js/challenges/03-geheime-code/caesar.js
// The file is copied exactly as written (not bundled or minified), so kids can read it.
import type { APIRoute, GetStaticPaths } from 'astro';

const scripts = import.meta.glob<string>('../../../../content/challenges/*/*.js', {
  query: '?raw',
  import: 'default',
  eager: true,
});

export const getStaticPaths = (() =>
  Object.entries(scripts).map(([path, code]) => {
    const [challenge, file] = path.split('/').slice(-2);
    return { params: { challenge, file }, props: { code } };
  })) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  new Response(props.code, {
    headers: { 'Content-Type': 'text/javascript; charset=utf-8' },
  });
