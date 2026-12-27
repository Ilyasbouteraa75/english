/* الإعلانات متوقفة حتى يكتمل التطبيق. لتشغيلها: ON = true، ثم ضع معرفك الحقيقي و TEST = false عند النشر.
   ولا تنس معرف التطبيق (APPLICATION_ID) في .github/workflows/android.yml */
(() => {
  const ON = false, TEST = true, EVERY = 10;     // إعلان بعد الفوز بكل عاشر مستوى، لا في وسط الدرس
  const ID = TEST ? 'ca-app-pub-3940256099942544/1033173712' : 'ca-app-pub-XXXXXXXXXXXXXXXX/YYYYYYYYYY';
  const M = ON && NATIVE('AdMob'); if (!M) return;
  const ready = M.initialize({ initializeForTesting: TEST });
  window.onLevelWin = (stage, i) => { if ((i + 1) % EVERY || !navigator.onLine) return; ready.then(() => M.prepareInterstitial({ adId: ID, isTesting: TEST })).then(() => M.showInterstitial()).catch(() => {}); };
})();
