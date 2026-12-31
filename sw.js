// Keeps the app itself (never the music) available offline. Values are filled in by vite.config.ts.
const CACHE = 'spotifyy-' + "9a2950682ec9";
const FILES = [".nojekyll","assets/APEv2Parser-BVFsI04R.js","assets/AbstractID3v1Parser-BRrykwW4.js","assets/AdtsFrameHeader-DqgE5KoE.js","assets/AiffParser-CEj-EaSc.js","assets/AmrParser-RxTH-ek8.js","assets/AsfParser-Dg5MV3zS.js","assets/BasicParser-9fZrrd4O.js","assets/CafParser-Bviws9rx.js","assets/DsdiffParser-Cq3uOmu1.js","assets/DsfParser-xw96Ullj.js","assets/EmbeddedID3v2-DuWLQayf.js","assets/FlacParser-Dt8ZkzBV.js","assets/FlacStream-fTWbIR19.js","assets/FlacToken-kp8cROH-.js","assets/FrameParser-Ds2_Zz4L.js","assets/ID3v1Parser-C8pYmmQx.js","assets/ID3v2Parser-CXrCrix-.js","assets/MP4Parser-Bkscgney.js","assets/MatroskaParser-C0OX_XiM.js","assets/MediaFileType-CjKKa4vC.js","assets/MpegParser-Cqs-4AWG.js","assets/MusepackParser-DTT_OaG6.js","assets/OggParser-BmhtNGGq.js","assets/SphericalVideo-BeT_pVAL.js","assets/TokenizerView-CASJ07Yv.js","assets/Util-ClPCEr8v.js","assets/VorbisTag-M5UY8VHR.js","assets/WavPackParser-BjPiB_vo.js","assets/WaveChunk-_6amYTnL.js","assets/WaveParser-BZzW4bj_.js","assets/core-BQnLNIkW.js","assets/core-DKXyMoAd.js","assets/files.worker-Ch9H8_Ur.js","assets/flac-CluWJVVX.js","assets/id3v2-DmHQwe0L.js","assets/index-BmJmKF3f.css","assets/index-Dh2SLZgm.js","assets/validate-DY8Uujlw.js","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","./","logo.svg","manifest.webmanifest"];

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
