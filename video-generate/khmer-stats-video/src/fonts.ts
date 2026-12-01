import {continueRender, delayRender, staticFile} from 'remotion';

const FACES: [family: string, file: string, weight: string][] = [
  ['NotoKhmerLocal', 'fonts/noto-sans-khmer-khmer-500-normal.woff2', '500'],
  ['NotoKhmerLocal', 'fonts/noto-sans-khmer-khmer-700-normal.woff2', '700'],
  ['InterLocal', 'fonts/inter-latin-600-normal.woff2', '600'],
  ['InterLocal', 'fonts/inter-latin-800-normal.woff2', '800'],
];

let loaded = false;

/** Load bundled fonts before any frame renders (no network needed). */
export const loadFonts = () => {
  if (loaded || typeof document === 'undefined') return;
  loaded = true;
  const handle = delayRender('Loading Khmer + Latin fonts');
  Promise.all(
    FACES.map(async ([family, file, weight]) => {
      const face = new FontFace(family, `url(${staticFile(file)}) format('woff2')`, {weight});
      await face.load();
      (document.fonts as unknown as {add: (f: FontFace) => void}).add(face);
    }),
  )
    .then(() => continueRender(handle))
    .catch((e) => {
      console.error(e);
      continueRender(handle);
    });
};
