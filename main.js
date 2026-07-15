const { app, BrowserWindow } = require('electron');

let mainWindow;

app.whenReady().then(() => {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 900,
    title: '点歌后台管理',
    icon: null,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true
    }
  });

  // 加载点歌后台地址
  mainWindow.loadURL('https://cloud1-d3gnhmf7db8123c55-1445044577.ap-shanghai.app.tcloudbase.com/');

  // 去掉菜单栏（更干净）
  mainWindow.setMenuBarVisibility(false);

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
});

app.on('window-all-closed', () => {
  app.quit();
});
