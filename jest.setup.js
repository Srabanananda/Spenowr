jest.mock('react-native-reanimated', () => {
  const { View } = require('react-native');
  const Extrapolation = {
    CLAMP: 'clamp',
    EXTEND: 'extend',
    IDENTITY: 'identity',
  };
  const interpolate = (value, inputRange, outputRange) => {
    const [inMin, inMax] = inputRange;
    const [outMin, outMax] = outputRange;
    if (inMax === inMin) {
      return outMin;
    }
    const t = Math.min(
      Math.max((value - inMin) / (inMax - inMin), 0),
      1,
    );
    return outMin + t * (outMax - outMin);
  };
  const useAnimatedStyle = (updater) => {
    if (typeof updater === 'function') {
      try {
        return updater();
      } catch {
        return {};
      }
    }
    return {};
  };
  return {
    __esModule: true,
    default: { View },
    interpolate,
    Extrapolation,
    useAnimatedStyle,
  };
});

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

jest.mock('@react-native-community/netinfo', () =>
  require('@react-native-community/netinfo/jest/netinfo-mock.js'),
);

jest.mock('@react-native-community/push-notification-ios', () => ({
  addEventListener: jest.fn(),
  requestPermissions: jest.fn(),
  getInitialNotification: jest.fn(() => Promise.resolve(null)),
  FetchResult: { NewData: 'UIBackgroundFetchResultNewData' },
}));

jest.mock('react-native-device-info', () =>
  require('react-native-device-info/jest/react-native-device-info-mock.js'),
);

jest.mock('react-native-webview', () => {
  const { View } = require('react-native');
  return { WebView: View };
});

jest.mock('react-native-razorpay', () => ({
  __esModule: true,
  default: {
    open: jest.fn(() => Promise.resolve({})),
  },
}));

jest.mock('react-native-fs', () => ({
  DocumentDirectoryPath: '/tmp/documents',
  DownloadDirectoryPath: '/tmp/downloads',
  downloadFile: jest.fn(() => ({ promise: Promise.resolve({ statusCode: 200 }) })),
  writeFile: jest.fn(() => Promise.resolve()),
  readFile: jest.fn(() => Promise.resolve('')),
  exists: jest.fn(() => Promise.resolve(false)),
  unlink: jest.fn(() => Promise.resolve()),
}));

jest.mock('react-native-push-notification', () => ({
  configure: jest.fn(),
  createChannel: jest.fn(),
  localNotification: jest.fn(),
  localNotificationSchedule: jest.fn(),
  cancelLocalNotifications: jest.fn(),
  cancelAllLocalNotifications: jest.fn(),
  getScheduledLocalNotifications: jest.fn((cb) => cb([])),
  removeAllDeliveredNotifications: jest.fn(),
  getDeliveredNotifications: jest.fn((cb) => cb([])),
  setApplicationIconBadgeNumber: jest.fn(),
  requestPermissions: jest.fn(),
  checkPermissions: jest.fn((cb) => cb({ alert: true })),
}));

jest.mock('react-native-gesture-handler', () => {
  const { View } = require('react-native');
  return {
    GestureHandlerRootView: View,
    PanGestureHandler: View,
    TapGestureHandler: View,
    State: {},
    Directions: {},
  };
});

jest.mock('@react-native-firebase/analytics', () => () => ({
  logScreenView: jest.fn(() => Promise.resolve()),
}));
jest.mock('@react-native-firebase/messaging', () => () => ({
  setBackgroundMessageHandler: jest.fn(),
  onMessage: jest.fn(),
}));
jest.mock('react-native-google-mobile-ads', () => {
  const mockInterstitial = {
    addAdEventsListener: jest.fn(() => jest.fn()),
    addAdEventListener: jest.fn(() => jest.fn()),
    load: jest.fn(() => Promise.resolve()),
    show: jest.fn(() => Promise.resolve()),
  };
  return {
    __esModule: true,
    default: jest.fn(() =>
      Promise.resolve({
        setRequestConfiguration: jest.fn(() => Promise.resolve()),
      }),
    ),
    InterstitialAd: {
      createForAdRequest: jest.fn(() => mockInterstitial),
    },
    TestIds: {
      INTERSTITIAL: 'test-interstitial',
    },
    AdEventType: {
      LOADED: 'loaded',
      ERROR: 'error',
      CLOSED: 'closed',
    },
    useInterstitialAd: jest.fn(() => ({
      isLoaded: false,
      isClosed: false,
      load: jest.fn(),
      show: jest.fn(),
    })),
    MaxAdContentRating: {},
  };
});
jest.mock('react-native-simple-toast', () => ({
  show: jest.fn(),
  LONG: 1,
  SHORT: 0,
}));

jest.mock('react-native-iap', () => ({
  withIAPContext: (C) => C,
}));

jest.mock('react-native-track-player', () => ({
  __esModule: true,
  default: {
    setupPlayer: jest.fn(() => Promise.resolve()),
    addEventListener: jest.fn(),
  },
  Event: { RemotePlay: 'remote-play', RemotePause: 'remote-pause' },
}));
