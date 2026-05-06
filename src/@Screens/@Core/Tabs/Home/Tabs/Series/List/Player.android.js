import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import Slider from '@react-native-community/slider';
import Icon from 'react-native-vector-icons/Ionicons';
import { moderateScale } from 'react-native-size-matters';
import TrackPlayer, { State, usePlaybackState, useProgress } from 'react-native-track-player';

const MusicPlayer = ({ route, navigation }) => {
  const { songs = [], initialSongIndex = 0 } = route?.params;
  const [currentTrack, setCurrentTrack] = useState(initialSongIndex);
  const playbackState = usePlaybackState();
  const { position, duration } = useProgress();

  useEffect(() => {
    const setupSeriesPlayer = async () => {
      try {
        await TrackPlayer.setupPlayer();
      } catch (error) {
        // setupPlayer throws if already initialized, safe to continue.
      }

      try {
        await TrackPlayer.reset();
        const queue = songs
          .filter((song) => song?.url)
          .map((song, index) => ({
            id: `${song?.article_id || index}`,
            url: song.url,
            title: song?.title || '',
            artist: song?.artist_name || '',
            artwork: song?.cover || '',
          }));

        if (!queue.length) return;

        await TrackPlayer.add(queue);
        await TrackPlayer.skip(initialSongIndex);
        setCurrentTrack(initialSongIndex);
        await TrackPlayer.play();
      } catch (error) {
        console.log('Error setting up series player', error);
      }
    };

    setupSeriesPlayer();

    return () => {
      TrackPlayer.reset().catch(() => null);
    };
  }, []);

  const playPauseSound = async () => {
    try {
      if (playbackState === State.Playing) {
        await TrackPlayer.pause();
      } else {
        await TrackPlayer.play();
      }
    } catch (error) {
      console.log('Playback toggle error', error);
    }
  };

  const nextTrack = async () => {
    if (!songs.length) return;
    let nextIndex = currentTrack + 1;
    if (nextIndex >= songs.length) {
      nextIndex = 0;
    }
    await TrackPlayer.skip(nextIndex);
    await TrackPlayer.play();
    setCurrentTrack(nextIndex);
  };

  const previousTrack = async () => {
    if (!songs.length) return;
    let prevIndex = currentTrack - 1;
    if (prevIndex < 0) {
      prevIndex = songs.length - 1;
    }
    await TrackPlayer.skip(prevIndex);
    await TrackPlayer.play();
    setCurrentTrack(prevIndex);
  };

  const onSliderValueChange = async (value) => {
    await TrackPlayer.seekTo(value);
  };

  return (
    <View style={styles.container}>
        <TouchableOpacity onPress={()=>{
            navigation.goBack()
        }} style={{ alignSelf: 'flex-start', marginBottom:20, bottom:20 }}>
            <Image resizeMode={'cover'} source={require('@Assets/images/back_arrow.png')} style={{width:moderateScale(30),height:moderateScale(20),tintColor: '#000'}}></Image>
        </TouchableOpacity>
      <Image source={{ uri: songs?.[currentTrack]?.cover }} style={styles.image} />
      <Text style={styles.title}>{songs?.[currentTrack]?.title || ''}</Text>
      <Text style={styles.description}>{songs?.[currentTrack]?.artist_name || ''}</Text>

      <Slider
        style={styles.slider}
        minimumValue={0}
        maximumValue={duration || 0}
        value={position}
        onValueChange={onSliderValueChange}
        minimumTrackTintColor="#1DB954"
        maximumTrackTintColor="#000000"
        thumbTintColor="#1DB954"
      />
      <View style={styles.timeContainer}>
        <Text style={styles.timeText}>{formatTime(position)}</Text>
        <Text style={styles.timeText}>{formatTime(duration)}</Text>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity onPress={previousTrack}>
          <Icon name="play-back" size={30} color="#000" />
        </TouchableOpacity>

        <TouchableOpacity onPress={playPauseSound}>
          <Icon name={playbackState === State.Playing ? "pause" : "play"} size={30} color="#000" />
        </TouchableOpacity>

        <TouchableOpacity onPress={nextTrack}>
          <Icon name="play-forward" size={30} color="#000" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const formatTime = (seconds) => {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${minutes}:${remainingSeconds < 10 ? '0' : ''}${remainingSeconds}`;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  image: {
    width: 300,
    height: 300,
    marginBottom: 20,
    borderRadius:10,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign:'center'
  },
  description: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  timeContainer: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  timeText: {
    fontSize: 14,
    color: '#666',
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '80%',
  },
});

export default MusicPlayer;
