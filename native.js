/* جسر أندرويد: يعمل داخل تطبيق Capacitor فقط، ولا يفعل شيئا في المتصفح */
const NATIVE = name => {
  const c = window.Capacitor; if (!c || (c.isNativePlatform && !c.isNativePlatform())) return null;
  if (c.Plugins && c.Plugins[name]) return c.Plugins[name];
  if (c.isPluginAvailable && !c.isPluginAvailable(name)) return null;
  return c.registerPlugin ? c.registerPlugin(name) : null;
};
(() => {                       // نطق النصوص: متصفح أندرويد الداخلي لا يدعمه، فنستعمل محرك الهاتف
  const T = NATIVE('TextToSpeech'); if (!T) return;
  const def = (n, v) => { try { Object.defineProperty(window, n, { value: v, configurable: true, writable: true }); } catch (e) { window[n] = v; } };
  def('SpeechSynthesisUtterance', function (t) { this.text = t; this.lang = 'en-US'; this.rate = 1; });
  def('speechSynthesis', { onvoiceschanged: null, getVoices: () => [], cancel: () => { try { Promise.resolve(T.stop()).catch(() => {}); } catch (e) {} }, speak: u => { T.speak({ text: u.text, lang: u.lang, rate: u.rate, pitch: 1, volume: 1 }).catch(() => {}); } });
})();
