import type {CapacitorConfig} from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.bhairabseba.app',
  appName: 'ভৈরব সেবা',
  webDir: 'dist',
  android: {
    allowMixedContent: false,
    backgroundColor: '#1B2A41',
  },
  server: {
    androidScheme: 'https',
  },
};

export default config;
