import {bundle} from '@remotion/bundler';
import {copyFile, cp, mkdir, mkdtemp, realpath, rm} from 'node:fs/promises';
import path from 'node:path';
import {existsSync} from 'node:fs';

export async function bundleLesson(entryPoint, lesson) {
  const work = path.resolve('build', 'lesson-render-temp');
  await mkdir(work, {recursive: true});
  const staging = await mkdtemp(path.join(work, `${lesson}-`));
  const publicDir = path.join(staging, 'public');
  const dispose = async () => {
    const resolved = await realpath(staging);
    if (path.dirname(resolved) !== await realpath(work)) throw new Error('Unexpected lesson staging path');
    await rm(resolved, {recursive: true, force: true});
  };
  try {
    const assets = [
      ...(existsSync('public/audio/music-bed.mp3') ? ['audio/music-bed.mp3'] : []),
      `audio/${lesson}/narration.wav`,
      `presenter/${lesson}/presenter-poses-v2.png`,
    ];
    for (const asset of assets) {
      const target = path.join(publicDir, asset);
      await mkdir(path.dirname(target), {recursive: true});
      await copyFile(path.join('public', asset), target);
    }
    await cp('public/fonts', path.join(publicDir, 'fonts'), {recursive: true});
    await cp('public/audio/sfx', path.join(publicDir, 'audio/sfx'), {recursive: true});
    if (existsSync(`public/images/${lesson}`)) {
      await cp(`public/images/${lesson}`, path.join(publicDir, 'images', lesson), {recursive: true});
    }
    const serveUrl = await bundle({entryPoint, publicDir, outDir: path.join(staging, 'bundle')});
    return {serveUrl, dispose};
  } catch (error) {
    await dispose();
    throw error;
  }
}
