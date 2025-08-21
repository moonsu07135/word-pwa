self.addEventListener("install", function (event) {
  console.log("✅ [서비스워커] 설치됨");
  self.skipWaiting(); // 즉시 활성화
});

self.addEventListener("activate", function (event) {
  console.log("✅ [서비스워커] 활성화됨");
});

self.addEventListener("fetch", function (event) {
  // 빈 fetch 핸들러라도 있어야 설치 조건 충족됨
});
