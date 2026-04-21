/**
 *  Created By @name Sukumar_Abhijeet
 */
import Toast from 'react-native-simple-toast';
function normalizeNotificationPayload(payload) {
    if (payload == null) {
        return {};
    }
    if (typeof payload === 'object' && !Array.isArray(payload)) {
        return payload;
    }
    if (typeof payload === 'string') {
        try {
            return JSON.parse(payload);
        } catch {
            return {};
        }
    }
    return {};
}

export const PushNotificationService = (notification, navigation) => {
    try {
        if (!navigation || typeof navigation.navigate !== 'function') {
            return;
        }
        const { navigate } = navigation;
        const { payload, targetScreen = '' } = notification || {};
        if (!targetScreen || typeof targetScreen !== 'string') {
            Toast.show('Unable to Process Notification');
            return;
        }
        const newPayload = normalizeNotificationPayload(payload);
        navigate(targetScreen, newPayload);
    } catch (error) {
        Toast.show('Unable to Process Notification');
    }
};