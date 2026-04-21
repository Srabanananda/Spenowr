import TrackPlayer, { Event } from 'react-native-track-player';

export const PlaybackService = async function () {
    try {
        TrackPlayer.addEventListener(Event.RemotePlay, () => {
            TrackPlayer.play().catch(() => {});
        });
        TrackPlayer.addEventListener(Event.RemotePause, () => {
            TrackPlayer.pause().catch(() => {});
        });
    } catch (e) {
        console.log('PlaybackService setup:', e?.message ?? e);
    }
};