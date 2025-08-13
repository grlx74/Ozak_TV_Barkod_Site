'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {".git/COMMIT_EDITMSG": "a25a07abbeb4a772c9c00b5fa6b17f1a",
".git/config": "96d0f0f672c79e4eade4e3d82b42e893",
".git/description": "a0a7c3fff21f2aea3cfa1d0316dd816c",
".git/HEAD": "cf7dd3ce51958c5f13fece957cc417fb",
".git/hooks/applypatch-msg.sample": "ce562e08d8098926a3862fc6e7905199",
".git/hooks/commit-msg.sample": "579a3c1e12a1e74a98169175fb913012",
".git/hooks/fsmonitor-watchman.sample": "a0b2633a2c8e97501610bd3f73da66fc",
".git/hooks/post-update.sample": "2b7ea5cee3c49ff53d41e00785eb974c",
".git/hooks/pre-applypatch.sample": "054f9ffb8bfe04a599751cc757226dda",
".git/hooks/pre-commit.sample": "5029bfab85b1c39281aa9697379ea444",
".git/hooks/pre-merge-commit.sample": "39cb268e2a85d436b9eb6f47614c3cbc",
".git/hooks/pre-push.sample": "2c642152299a94e05ea26eae11993b13",
".git/hooks/pre-rebase.sample": "56e45f2bcbc8226d2b4200f7c46371bf",
".git/hooks/pre-receive.sample": "2ad18ec82c20af7b5926ed9cea6aeedd",
".git/hooks/prepare-commit-msg.sample": "2b5c047bdb474555e1787db32b2d2fc5",
".git/hooks/push-to-checkout.sample": "c7ab00c7784efeadad3ae9b228d4b4db",
".git/hooks/sendemail-validate.sample": "4d67df3a8d5c98cb8565c07e42be0b04",
".git/hooks/update.sample": "647ae13c682f7827c22f5fc08a03674e",
".git/index": "48bc7397203c60401d03fe5b9186a86e",
".git/info/exclude": "036208b4a1ab4a235d75c181e685e5a3",
".git/logs/HEAD": "9811fc1eaec149332765c194ccc16f9e",
".git/logs/refs/heads/main": "b708e61c5cb491d0a8ad677a0f980b80",
".git/logs/refs/remotes/origin/main": "b58b768063cf4203c48d15bda0e14600",
".git/objects/1a/d7683b343914430a62157ebf451b9b2aa95cac": "94fdc36a022769ae6a8c6c98e87b3452",
".git/objects/28/fd784c15f5ede45ef232814d8b1bfe7bab2997": "0c063467903c3f65e663ad8a93278016",
".git/objects/2d/ba5e1fc49846305be552c62a14bf6fed60a9e0": "59c188c90c9d5756f309f316e80724e4",
".git/objects/2e/e3fe9458844e135db4d4f434913fe67f478629": "504a4ff1d53de3d511bd482641409be9",
".git/objects/33/6849d474ffdf15a9149c2e999295770b826c6c": "03eaa0c504bbe7ec9ae8650e01193bd1",
".git/objects/33/d0ac630915587ebd4bbe8597b2254fd9f6baf7": "511b8c2619b7c71651e214516c195f52",
".git/objects/36/cbe3835d3d3c681fbdc10f0f5271b4b01a8b0e": "6b6d280eff44c5b328fab6bbc162a980",
".git/objects/3a/bf18c41c58c933308c244a875bf383856e103e": "30790d31a35e3622fd7b3849c9bf1894",
".git/objects/49/ad29511a044ff5ceba39e540d5a8869c2ab299": "f07b27eefbe0a04a28cad577fb0aa193",
".git/objects/4c/51fb2d35630595c50f37c2bf5e1ceaf14c1a1e": "a20985c22880b353a0e347c2c6382997",
".git/objects/4e/3b3c7ef9aec23ebedce2cd418e3c284c999225": "30b14a7b7b5c78014beef1b5ca495c97",
".git/objects/53/18a6956a86af56edbf5d2c8fdd654bcc943e88": "a686c83ba0910f09872b90fd86a98a8f",
".git/objects/53/3d2508cc1abb665366c7c8368963561d8c24e0": "4592c949830452e9c2bb87f305940304",
".git/objects/5e/a6910d924457c32f3145a9bbab931b039cbf9e": "841310b8b83f3431b4fdc16acfa03db0",
".git/objects/60/2362f32ccb07b2ac676f353de3b32f5ca7b0ae": "3d9467f3cbb9dedd4e26fd89c727dfc3",
".git/objects/68/56c03ef5b8238292c799594837aa4391874b38": "15dd1c4a59759ce5ddabec952fe5aa6c",
".git/objects/70/a234a3df0f8c93b4c4742536b997bf04980585": "d95736cd43d2676a49e58b0ee61c1fb9",
".git/objects/73/c63bcf89a317ff882ba74ecb132b01c374a66f": "6ae390f0843274091d1e2838d9399c51",
".git/objects/74/a16ec9f3b11ec1e4cd46d8986028a4c8a11eb5": "61e02da99ea998cfee8fedb0b088ae17",
".git/objects/79/f11a50f1c9027bfde0b3c043d883f5ca225f71": "745eb88fd0e0387db4c0d4bbbf8d3390",
".git/objects/89/3a4a8706c9e6f0a00b7f094898c7fde92f8efa": "a883e8456f15ab703f50566fa89767a7",
".git/objects/8a/aa46ac1ae21512746f852a42ba87e4165dfdd1": "1d8820d345e38b30de033aa4b5a23e7b",
".git/objects/8e/3c7d6bbbef6e7cefcdd4df877e7ed0ee4af46e": "025a3d8b84f839de674cd3567fdb7b1b",
".git/objects/8e/7a59ce0dd7f549bfe473b6ceb08f0f17825ca8": "3e01cd6fe788043e447e628eceb10087",
".git/objects/97/69b4ed32f353725a46235f3a4108d14a3102ed": "5537a928f2f0844e5570da357a3cadb0",
".git/objects/9b/d3accc7e6a1485f4b1ddfbeeaae04e67e121d8": "784f8e1966649133f308f05f2d98214f",
".git/objects/ae/f892ea88a27bf687582b1ede1915b6b302568e": "549209b24e84887bc2c3492059ac4827",
".git/objects/b9/6a5236065a6c0fb7193cb2bb2f538b2d7b4788": "4227e5e94459652d40710ef438055fe5",
".git/objects/c5/2f9407e4fc1e8a29f7831e8d79eac068524e8d": "bbd2a700872f2c0b690b046d2d53cec0",
".git/objects/c5/ba242ffd0f457a61f676e8bb9164f1d3259462": "e99cf47e2b1a384b0a8dd4539d937772",
".git/objects/c8/08fb85f7e1f0bf2055866aed144791a1409207": "92cdd8b3553e66b1f3185e40eb77684e",
".git/objects/d4/3532a2348cc9c26053ddb5802f0e5d4b8abc05": "3dad9b209346b1723bb2cc68e7e42a44",
".git/objects/d7/5d8990ad99efee5a8720db29ba97ddd97076c5": "626dd6b6af9a1d4c02d1dcec3a28c2bf",
".git/objects/dc/11fdb45a686de35a7f8c24f3ac5f134761b8a9": "761c08dfe3c67fe7f31a98f6e2be3c9c",
".git/objects/e0/7ac7b837115a3d31ed52874a73bd277791e6bf": "74ebcb23eb10724ed101c9ff99cfa39f",
".git/objects/e6/9de29bb2d1d6434b8b29ae775ad8c2e48c5391": "c70c34cbeefd40e7c0149b7a0c2c64c2",
".git/objects/ef/9de2fc44eae179c9af040339f904b162928575": "4cb6cde9688e1cbedbc1b3f2702af8f2",
".git/objects/f2/04823a42f2d890f945f70d88b8e2d921c6ae26": "6b47f314ffc35cf6a1ced3208ecc857d",
".git/objects/f3/4b60932dbca591aae13876a42f34e11bccc060": "3ccc9d57809d815e75f2aac0df2b72eb",
".git/objects/f7/a91bbb1f0fd97de6f933c48ee6b347c9909a73": "e0d82ff92c5a901bc245b59510145827",
".git/objects/fa/32286f56267a63600e44326d701d7b6e1c5dcb": "f9f951ef6e58e9be4b38b608a068e336",
".git/refs/heads/main": "d352149d803020ee852ec8b8d879f9e7",
".git/refs/remotes/origin/main": "d352149d803020ee852ec8b8d879f9e7",
"assets/AssetManifest.bin": "97fa6f3afe4c3eaa9db37fae504f1179",
"assets/AssetManifest.bin.json": "c7320c74e890d26d83e81a0d55f4de0a",
"assets/AssetManifest.json": "9483ef7ce3da780fd454d629da315e5e",
"assets/assets/error.mp3": "3b73ba28755058d2b3ec24290fd594a9",
"assets/assets/ok.mp3": "ec862a18564160441e8bba358c996e9e",
"assets/FontManifest.json": "7b2a36307916a9721811788013e65289",
"assets/fonts/MaterialIcons-Regular.otf": "882f2d731c1ac89ec2127fd940f1a51e",
"assets/NOTICES": "308eab4c71b9829b904272f124d4e9ae",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "728b2d477d9b8c14593d4f9b82b484f3",
"canvaskit/canvaskit.js.symbols": "bdcd3835edf8586b6d6edfce8749fb77",
"canvaskit/canvaskit.wasm": "7a3f4ae7d65fc1de6a6e7ddd3224bc93",
"canvaskit/chromium/canvaskit.js": "8191e843020c832c9cf8852a4b909d4c",
"canvaskit/chromium/canvaskit.js.symbols": "b61b5f4673c9698029fa0a746a9ad581",
"canvaskit/chromium/canvaskit.wasm": "f504de372e31c8031018a9ec0a9ef5f0",
"canvaskit/skwasm.js": "ea559890a088fe28b4ddf70e17e60052",
"canvaskit/skwasm.js.symbols": "e72c79950c8a8483d826a7f0560573a1",
"canvaskit/skwasm.wasm": "39dd80367a4e71582d234948adc521c0",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "83d881c1dbb6d6bcd6b42e274605b69c",
"flutter_bootstrap.js": "7df08572bd891a781e7a62b10a7cf3cc",
"icons/Icon-192.png": "16e0f94dcf836bc7289f518885f6cf20",
"icons/Icon-512.png": "14c839a22f2924ebeaf720fd1b071a86",
"icons/Icon-maskable-192.png": "c25efb015bbf6569c3f7c2b8875766c6",
"icons/Icon-maskable-512.png": "283392907a459ed44ba5e044560f1f02",
"index.html": "ead7d4c6ec13e2fa52fdc02aead40593",
"/": "ead7d4c6ec13e2fa52fdc02aead40593",
"main.dart.js": "f91262271b002c97c884ad307b01a366",
"manifest.json": "be9b49c5bcac9d4eca570ebc1b54cbc0",
"version.json": "bd24a71f300ced6df54ab9267386abc1"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
