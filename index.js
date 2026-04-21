/**
 * @format
 */
import '@react-native-firebase/app';
import React from 'react';
import {AppRegistry, LogBox} from 'react-native';
import messaging from '@react-native-firebase/messaging';
import App from './App';
import {name as appName} from './app.json';
import TrackPlayer from 'react-native-track-player';
import { PlaybackService } from './src/@Utils/services';
import PushNotification from 'react-native-push-notification';

messaging().setBackgroundMessageHandler(async (remoteMessage) => {
    try {
        console.log('Message handled in the background!', remoteMessage);
    } catch (e) {
        console.log('setBackgroundMessageHandler error:', e?.message ?? e);
    }
});

messaging().onMessage(async (remoteMessage) => {
    try {
        console.log('A new FCM message arrived!', remoteMessage);
    } catch (e) {
        console.log('onMessage error:', e?.message ?? e);
    }
});


LogBox.ignoreLogs(['EventEmitter.removeListener']);

function HeadlessCheck({ isHeadless }) {
    if (isHeadless) {
        // App has been launched in the background by iOS, ignore
        return null;
    }
    return <App />;
}
TrackPlayer.registerPlaybackService(() => PlaybackService);
AppRegistry.registerComponent(appName, () => HeadlessCheck);