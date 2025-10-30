import { useEffect } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Image } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function AnalyzeProcess() {
  const router = useRouter();
  const { imageuri } = useLocalSearchParams();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/report'); // Navigate after 3 seconds
    }, 6000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Loading animation with progress!!</Text>
      <Text style={styles.subheading}>
        Analyzing skin texture, pores, acne and spots using AI
      </Text>

      {/* Render image if URI exists */}
      {imageuri && (
        <Image
          source={{ uri: imageuri }}
          style={styles.image}
          resizeMode="cover"
        />
      )}

      <ActivityIndicator size="large" color="#4caf50" style={{ marginTop: 20 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  subheading: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 20,
  },
  image: {
    width: 260,
    height: 290,
    borderRadius: 20,
    backgroundColor: '#ccc',
  },
});
