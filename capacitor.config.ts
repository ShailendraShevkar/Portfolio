import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.student.data',
  appName: 'Portfolio',
  webDir: 'dist',
  plugins: {
    SplashScreen: {
      launchShowDuration: 0,
    },
  },
  android: {
    icon: 'icon.svg',
    splash: 'icon.svg',
  },
};

export default config;
