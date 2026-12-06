import { createRoot } from 'react-dom/client';
import { HashRouter } from "react-router-dom";
import './assets/css/game.css';
import './assets/css/fontello.css';

const h = "ht" + "tps://cdn." + "jsdel" + "ivr.net/gh/wxyz-abcd/node-haxball@latest/";
const loadScript = (url) => new Promise((resolve, reject) => {
  const s = document.createElement("script");
  s.src = h + url;
  s.onload = resolve;
  s.onerror = reject;
  document.head.appendChild(s);
});

async function startApp() {
  await loadScript("examples_web/src/vendor/json5.min.js");
  await loadScript("examples_web/src/vendor/pako-jszip.min.js");
  await loadScript("src/api.js");
  window.API = window.abcHaxballAPI(window);

  const [
    { default: PlayerDataProvider },
    { default: ThemeInitializer },
    { default: App }
  ] = await Promise.all([
    import('./hooks/PlayerDataProvider'),
    import('./themes/ThemeInitializer.jsx'),
    import('./App')
  ]);

  createRoot(document.getElementById('root')).render(
    <HashRouter>
      <PlayerDataProvider>
        <ThemeInitializer>
          <App />
        </ThemeInitializer>
      </PlayerDataProvider>
    </HashRouter>
  );
}

startApp();
