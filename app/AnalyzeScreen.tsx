import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as MediaLibrary from 'expo-media-library';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, Entypo } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function AnalyzeScreen() {
  const [image, setImage] = useState<string | null>(null);
  const router = useRouter();

  const requestPermission = async () => {
    const cameraStatus = await ImagePicker.requestCameraPermissionsAsync();
    const mediaStatus = await ImagePicker.requestMediaLibraryPermissionsAsync();
    const libraryStatus = await MediaLibrary.requestPermissionsAsync();

    return (
      cameraStatus.status === 'granted' &&
      mediaStatus.status === 'granted' &&
      libraryStatus.status === 'granted'
    );
  };

  const openCamera = async () => {
    const granted = await requestPermission();
    if (!granted) {
      Alert.alert('Permission is required to use the camera.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled && result.assets?.length > 0) {
      const asset = await MediaLibrary.createAssetAsync(result.assets[0].uri);
      const selectedImage = asset.uri;
      setImage(selectedImage);
      router.push({
        pathname: '/analyzeprocess',
        params: { imageuri: selectedImage },
      });
    }
  };

  const pickFromGallery = async () => {
    const granted = await requestPermission();
    if (!granted) {
      Alert.alert('Permission is required to access the gallery.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled && result.assets?.length > 0) {
      const asset = await MediaLibrary.createAssetAsync(result.assets[0].uri);
      const selectedImage = asset.uri;
      setImage(selectedImage);
      router.push({
        pathname: '/analyzeprocess',
        params: { imageuri: selectedImage },
      });
    }
  };

  return (
    <LinearGradient colors={['#cdeef4ff', '#faf8e3ff']} style={styles.container}>
      <Text style={styles.title}>Let's Analyze Your Skin!!</Text>

      <View style={styles.iconColumn}>
        <TouchableOpacity style={styles.box} onPress={openCamera}>
          <Ionicons name="camera" size={50} color="#6a88cfff" />
          <Text style={styles.iconLabel}>Camera</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.box} onPress={pickFromGallery}>
          <Entypo name="image" size={50} color="#6a88cfff" />
          <Text style={styles.iconLabel}>Gallery</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 100,
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 40,
  },
  iconColumn: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  box: {
    width: '80%',
    backgroundColor: '#ffffffee',
    borderRadius: 16,
    paddingVertical: 27,
    paddingHorizontal: 23,
    marginVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  iconLabel: {
    marginTop: 10,
    fontSize: 18,
    color: '#151f7bff',
    fontWeight: '600',
  },
});
