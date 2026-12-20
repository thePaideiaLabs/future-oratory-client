// Future Oratory Desktop Client — Electron Main Process
// Dedicated native window for https://futureoratory.cn (online-first, zero content cache).

const { app, BrowserWindow, shell, Menu, session, dialog, ipcMain, systemPreferences } = require('electron');
const path = require('path');

const SITE_URL = 'https://futureoratory.cn';

const IN_APP_POPUP_HOSTS = [
  'futureoratory.cn',
  'futureoratory.com',
  'accounts.google.com',
  'oauth2.googleapis.com',
  'graph.qq.com',
  'ptlogin2.qq.com',
  'appleid.apple.com',
  'openauth.alipay.com',
  'excashier.alipay.com',
  'mapi.alipay.com',
  'checkout.stripe.com',
  'js.stripe.com',
  'waffo.ai',
  'creem.io',
  'zhifux.com',
  'xunhupay.com',
  'xunhuweb.com',
  'dpweixin.com',
  'challenges.cloudflare.com',
  'turnstile.cloudflare.com',
];

const IN_APP_NAV_HOSTS = [
  'futureoratory.cn',
  'futureoratory.com',
  'thepaideialabs.com',
  'accounts.google.com',
  'graph.qq.com',
  'ptlogin2.qq.com',
  'appleid.apple.com',
  'openauth.alipay.com',
  'excashier.alipay.com',
  'checkout.stripe.com',
  'waffo.ai',
  'creem.io',
  'zhifux.com',
  'xunhupay.com',
  'xunhuweb.com',
  'challenges.cloudflare.com',
  'turnstile.cloudflare.com',
];

const MIC_ALLOWED_HOSTS = [
  'futureoratory.cn',
  'futureoratory.com',
];

const hostOf = (targetUrl) => {
  try {
    return new URL(targetUrl).hostname;
  } catch (e) {
    return '';
  }
};

const matches = (host, list) => list.some((h) => host === h || host.endsWith(`.${h}`));
const shouldOpenInApp = (targetUrl) => matches(hostOf(targetUrl), IN_APP_POPUP_HOSTS);

let mainWindow = null;

function chromeUserAgent() {
  const platform = process.platform;
  if (platform === 'darwin') {
    return 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) '
      + 'AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';
  }
  if (platform === 'win32') {
    return 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) '
      + 'AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';
  }
  return 'Mozilla/5.0 (X11; Linux x86_64) '
    + 'AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';
}

const CHROME_UA = chromeUserAgent();
app.userAgentFallback = CHROME_UA;

app.commandLine.appendSwitch('disable-features', 'ThirdPartyStoragePartitioning,IsolateOrigins');
app.commandLine.appendSwitch('enable-features', 'AllowThirdPartyCookies');

const gotTheLock = app.requestSingleInstanceLock();
if (!gotTheLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });
}

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1024,
    minHeight: 680,
    title: '未来演说 · Future Oratory',
    backgroundColor: '#f8f8f6',
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      nativeWindowOpen: true,
      userAgent: CHROME_UA,
      webSecurity: true,
      allowRunningInsecureContent: false,
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  mainWindow.loadURL(SITE_URL);

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (shouldOpenInApp(url)) {
      return {
        action: 'allow',
        overrideBrowserWindowOptions: {
          width: 520,
          height: 700,
          modal: false,
          parent: mainWindow,
          title: 'Future Oratory',
          backgroundColor: '#ffffff',
          webPreferences: {
            contextIsolation: true,
            nodeIntegration: false,
          },
        },
      };
    }
    shell.openExternal(url);
    return { action: 'deny' };
  });

  mainWindow.webContents.on('will-navigate', (event, url) => {
    const host = hostOf(url);
    if (matches(host, IN_APP_NAV_HOSTS)) return;
    event.preventDefault();
    shell.openExternal(url);
  });

  session.defaultSession.on('will-download', (event, item) => {
    item.once('done', (e, state) => {
      if (state === 'completed') {
        const p = item.getSavePath();
        if (mainWindow && !mainWindow.isDestroyed()) {
          dialog.showMessageBox(mainWindow, {
            type: 'info',
            title: '下载完成 / Download Complete',
            message: `已保存：${item.getFilename()}`,
            detail: p,
            buttons: ['好', '打开所在文件夹'],
            defaultId: 0,
            cancelId: 0,
          }).then(({ response }) => {
            if (response === 1) shell.showItemInFolder(p);
          });
        }
      }
    });
  });

  mainWindow.webContents.on('render-process-gone', (event, details) => {
    if (!mainWindow || mainWindow.isDestroyed()) return;
    dialog.showMessageBox(mainWindow, {
      type: 'error',
      title: '页面异常',
      message: '页面渲染进程已退出',
      detail: `原因：${details.reason}\n\n点击「重新加载」可恢复。`,
      buttons: ['重新加载', '退出'],
      defaultId: 0,
      cancelId: 1,
    }).then(({ response }) => {
      if (response === 0) mainWindow.reload();
      else app.quit();
    });
  });

  mainWindow.webContents.on('did-fail-load', (event, errorCode, errorDesc, validatedURL, isMainFrame) => {
    if (!isMainFrame) return;
    if (errorCode === -3) return;
    const html = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">
<title>连不上未来演说</title>
<style>
  html,body{height:100%;margin:0}
  body{display:flex;flex-direction:column;align-items:center;justify-content:center;
       background:#f8f8f6;color:#2b2b2b;
       font-family:-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;text-align:center;padding:24px}
  h1{font-family:Georgia,"Songti SC",serif;font-size:1.6rem;font-weight:600;margin:0 0 12px;color:#9E4B2A}
  p{margin:0 0 8px;font-size:.92rem;line-height:1.8;color:#666;max-width:420px}
  code{font-family:ui-monospace,monospace;font-size:.8rem;color:#999}
  button{margin-top:24px;padding:9px 22px;border:1px solid #9E4B2A;border-radius:999px;
         background:#9E4B2A;color:#fff;font:inherit;font-size:.9rem;cursor:pointer}
  button:hover{background:#7C391F}
</style></head><body>
<h1>连不上未来演说</h1>
<p>请检查网络连接后重试。如果网络正常但仍然打不开，可能是站点正在维护。</p>
<code>${errorDesc} (${errorCode})</code>
<button onclick="location.href='${SITE_URL}'">重新加载</button>
</body></html>`;
    mainWindow.loadURL(`data:text/html;charset=utf-8,${encodeURIComponent(html)}`);
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

function buildMenu() {
  const isMac = process.platform === 'darwin';
  const template = [
    ...(isMac
      ? [{
        label: '未来演说',
        submenu: [
          { role: 'about', label: '关于 未来演说' },
          { type: 'separator' },
          { role: 'hide', label: '隐藏 未来演说' },
          { role: 'hideOthers', label: '隐藏其他' },
          { role: 'unhide', label: '全部显示' },
          { type: 'separator' },
          { role: 'quit', label: '退出 未来演说' },
        ],
      }]
      : []),
    {
      label: '编辑',
      submenu: [
        { role: 'undo', label: '撤销' },
        { role: 'redo', label: '重做' },
        { type: 'separator' },
        { role: 'cut', label: '剪切' },
        { role: 'copy', label: '复制' },
        { role: 'paste', label: '粘贴' },
        { role: 'selectAll', label: '全选' },
      ],
    },
    {
      label: '视图',
      submenu: [
        { role: 'reload', label: '刷新' },
        { role: 'forceReload', label: '强制刷新' },
        { type: 'separator' },
        { role: 'resetZoom', label: '实际大小' },
        { role: 'zoomIn', label: '放大' },
        { role: 'zoomOut', label: '缩小' },
        { type: 'separator' },
        { role: 'togglefullscreen', label: '全屏' },
        { role: 'toggleDevTools', label: '开发者工具' },
      ],
    },
    {
      label: '窗口',
      submenu: [
        { role: 'minimize', label: '最小化' },
        { role: 'zoom', label: '缩放' },
        { role: 'close', label: '关闭窗口' },
      ],
    },
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

app.whenReady().then(() => {
  // Allow strictly-local microphone access for Future Oratory speaking practice
  session.defaultSession.setPermissionRequestHandler(async (webContents, permission, callback, details) => {
    const reqUrl = (details && details.requestingUrl) || webContents.getURL();
    const host = hostOf(reqUrl);
    if ((permission === 'media' || permission === 'audioCapture') && matches(host, MIC_ALLOWED_HOSTS)) {
      if (process.platform === 'darwin' && systemPreferences.askForMediaAccess) {
        try {
          const granted = await systemPreferences.askForMediaAccess('microphone');
          callback(granted);
          return;
        } catch (e) {
          callback(false);
          return;
        }
      }
      callback(true);
      return;
    }
    callback(false);
  });

  ipcMain.on('app:print', () => {
    if (!mainWindow || mainWindow.isDestroyed()) return;
    mainWindow.webContents.print({}, (success, reason) => {
      if (!success && reason) console.warn('[print]', reason);
    });
  });

  buildMenu();
  createMainWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createMainWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
