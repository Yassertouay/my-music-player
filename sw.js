// Keeps the app itself (never the music) available offline. Values are filled in by vite.config.ts.
const CACHE = 'spotifyy-' + "8048cf0af4ea";
const FILES = ["assets/APEv2Parser-iBDaHALn.js","assets/AbstractID3v1Parser-BQte5EeK.js","assets/AdtsFrameHeader-BLIwEYDk.js","assets/AiffParser-B3ZU9XjF.js","assets/AmrParser-C9iFhHJ0.js","assets/AsfParser-DVZcm6zi.js","assets/BasicParser-DsgxhWcp.js","assets/CafParser-DjTQwHQX.js","assets/DsdiffParser-BF6Dkqlv.js","assets/DsfParser-C9im1K-M.js","assets/EmbeddedID3v2-Bd_CtAmy.js","assets/FlacParser-CEtBKkcu.js","assets/FlacStream-07DmhGG4.js","assets/FlacToken-BWUKQThV.js","assets/FrameParser-DkII83Qn.js","assets/ID3v1Parser-BoZTt0Xo.js","assets/ID3v2Parser-Du84Kwa2.js","assets/MP4Parser-BHOxUiIt.js","assets/MatroskaParser-BHHVeQjZ.js","assets/MediaFileType-D6z-MIBO.js","assets/MpegParser-B9u3FYdd.js","assets/MusepackParser-BWKqy4AQ.js","assets/OggParser-B9Eswg3s.js","assets/SphericalVideo-DFwGcWfR.js","assets/TokenizerView-ChlfYPNg.js","assets/Util-BuPkCfmI.js","assets/VorbisTag-C3BQ8JYY.js","assets/WavPackParser-J6d7dXp4.js","assets/WaveChunk-Cz02UYft.js","assets/WaveParser-CE5ifaNY.js","assets/core-CcNIXCaU.js","assets/core-DBw7TNKv.js","assets/files.worker-Ch9H8_Ur.js","assets/flac-DwAkkRFL.js","assets/id3v2-DmHQwe0L.js","assets/index-DPCohtJM.css","assets/index-DuAl5_bf.js","assets/validate-4ZyGykvk.js","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","./","logo.svg","manifest.webmanifest"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(FILES.map((url) => new Request(url, { cache: 'reload' })))),
  );
});

// A new version takes over once every SPOTIFYY window is closed, so it never interrupts a song.
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('spotifyy-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  const key = request.mode === 'navigate' ? './' : request;
  // Many hosts send a Vary header, which would otherwise make saved scripts look like a different file.
  const options = { ignoreSearch: true, ignoreVary: true };
  event.respondWith(
    caches.open(CACHE).then((cache) => cache.match(key, options)).then((hit) => hit || fetch(request)),
  );
});
