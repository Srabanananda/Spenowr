import React, {
  useState,
  useRef,
  forwardRef,
  useImperativeHandle,
  useCallback,
} from 'react';
import { View, StyleSheet } from 'react-native';
import YoutubePlayer from 'react-native-youtube-iframe';
import { useFocusEffect } from '@react-navigation/native';

const extractYoutubeVideoId = (input = '') => {
  if (input == null) return '';
  const raw = String(input).trim();
  if (!raw) return '';
  if (!raw.includes('youtube.com') && !raw.includes('youtu.be')) return raw;
  const match = raw.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|v\/))([^?&/]+)/
  );
  return match?.[1] || '';
};

const YouTubePlayer = forwardRef(
  (
    {
      videoId = '',
      playerHeight = 220,
      playerContainerStyles = {},
    },
    ref
  ) => {
    const normalizedVideoId = extractYoutubeVideoId(videoId);
    const [playing, setPlaying] = useState(false);
    const [isReady, setIsReady] = useState(false); // ✅ track player ready state
    const playerRef = useRef(null);

    // ✅ Expose play/pause to parent via ref
    useImperativeHandle(ref, () => ({
      playVideo: () => {
        if (isReady && playerRef.current) {
          // ✅ On Android, directly calling on inner ref is more reliable
          playerRef.current.playVideo?.();
        }
        setPlaying(true);
      },
      pauseVideo: () => {
        if (isReady && playerRef.current) {
          playerRef.current.pauseVideo?.();
        }
        setPlaying(false);
      },
      toggle: () => {
        if (playing) {
          playerRef.current?.pauseVideo?.();
          setPlaying(false);
        } else {
          playerRef.current?.playVideo?.();
          setPlaying(true);
        }
      },
      stop: () => {
        playerRef.current?.pauseVideo?.();
        setPlaying(false);
      },
      isPlaying: () => playing,
    }), [playing, isReady]); // ✅ deps added so ref always has fresh values

    // ✅ Pause when screen loses focus
    useFocusEffect(
      useCallback(() => {
        return () => {
          playerRef.current?.pauseVideo?.();
          setPlaying(false);
          setIsReady(false); // ✅ reset ready state on blur
        };
      }, [])
    );

    if (!normalizedVideoId) return null;

    return (
      <View style={[styles.container, playerContainerStyles]}>
        <YoutubePlayer
          ref={playerRef}
          height={playerHeight}
          play={playing}
          videoId={normalizedVideoId}
          forceAndroidAutoplay={false}
          initialPlayerParams={{
            controls: true,
            rel: false,
            modestbranding: 1,
          }}
          webViewStyle={{ opacity: 0.99 }}
          webViewProps={{
            androidLayerType: 'hardware', // ✅ fixes rendering issues on Android
          }}
          onReady={() => {
            setIsReady(true); // ✅ mark player as ready
          }}
          onChangeState={(state) => {
            if (state === 'playing') {
              setPlaying(true);
            }
            if (state === 'ended') {
              setPlaying(false);
            }
            // ✅ intentionally NOT handling 'paused'
            // Android emits spurious 'paused' during buffering
            // which would kill playback before it starts
          }}
        />
      </View>
    );
  }
);

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
});

export default YouTubePlayer;
// /**
//  *  Created By @name Sukumar_Abhijeet
//  */
// import React, { useState, useRef, forwardRef, useImperativeHandle } from 'react';
// import { View } from 'react-native';
// import YoutubePlayer from 'react-native-youtube-iframe';
// import PropTypes from 'prop-types';
// import { useFocusEffect } from '@react-navigation/native';

// const YouTubePlayer = forwardRef(({ videoId = '', playerHeight = 300, playing = false, setPlaying, onStateChangeCallback, playerContainerStyles = {} }, ref) => {
//     // const [playing, setPlaying] = useState(false);
//     const playerRef = useRef(null);

//     // Exposing methods to parent component
//     // useImperativeHandle(ref, () => ({
//     //     playVideo: () => {
//     //         setPlaying(true);
//     //     },
       
//     // }));

//     // const onStateChange = (state) => {
//     //     onStateChangeCallback?.(state);
//     //     if (state === 'ended') setPlaying(false);
//     // };

//     useImperativeHandle(ref, () => ({
//       playVideo: () => setPlaying(true),
//       pauseVideo: () => setPlaying(false),
//   }));

//     useFocusEffect(
//         React.useCallback(() => {
//           return () => {
//             setPlaying(false);
//           };
//         }, [])
//       );

//     return (
//         <View style={playerContainerStyles}>
//            <YoutubePlayer
//       ref={playerRef}
//       height={playerHeight}
//       play={playing}
//       videoId={videoId}
//       webViewStyle={{opacity: 0.99}}
//       onChangeState={event => {
//         if (event === 'playing') setPlaying(true);
//         if (event === 'paused' || event === 'ended') setPlaying(false);
//     }}
//     />
//         </View>
//     );
// });

// YouTubePlayer.propTypes = {
//     onStateChangeCallback: PropTypes.func,
//     playerContainerStyles: PropTypes.object,
//     playerHeight: PropTypes.number,
//     videoId: PropTypes.string.isRequired,
// };

// export default YouTubePlayer;
