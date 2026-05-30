const { CapacitorConfig } = require('@capacitor/cli');

const config = {
  appId: 'com.tictactoe.game',
  appName: '井字棋',
  webDir: 'www',
  server: {
    androidScheme: 'https'
  },
  android: {
    backgroundColor: '#667eea',
    allowMixedContent: true,
    captureInput: true,
    webContentsDebuggingEnabled: false
  }
};

module.exports = config;