import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.yachayraices.app',
  appName: 'Yachay y Raices',
  webDir: 'dist',
  android: {
    allowMixedContent: false,
  },
  plugins: {
    AdMob: {
      initializeForTesting: true,
    },
  },
};

export default config;
