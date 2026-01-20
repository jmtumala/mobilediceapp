import { router } from 'expo-router';
import React from 'react';
import {
  ImageBackground,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function HomeScreen() {

  return (
    <ImageBackground
      source={{ uri: 'https://file.garden/aW9edqfqA36RH7gU/jhjhj.jpg' }}
      style={styles.background}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <View style={styles.titleContainer}>
            <Text style={styles.appName}>ROLL THE GRAND LINE!</Text>
            <Text style={styles.subtitle}>Find Your Treasure Roll!</Text>
          </View>
          
          <TouchableOpacity
            style={styles.startButton}
            onPress={() => router.push('/dice')}
          >
            <Text style={styles.startButtonText}>SET SAIL!</Text>
          </TouchableOpacity>
        </View>
        
      </SafeAreaView>
      <View style={styles.vignette} pointerEvents="none" />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  appName: {
    fontSize: 38,
    fontWeight: '900',
    color: '#fff',
    marginBottom: 5,
    textAlign: 'center',
    letterSpacing: 3,
  },
  subtitle: {
    fontSize: 26,
    color: '#FFD700',
    marginBottom: 0,
    textAlign: 'center',
    fontWeight: '700',
  },
  titleContainer: {
    backgroundColor: '#FF4500',
    paddingVertical: 20,
    paddingHorizontal: 30,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#FFD700',
    marginBottom: 40,
    alignItems: 'center',
  },
  startButton: {
    backgroundColor: '#FF4500',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: '#FFD700',
  },
  startButtonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  vignette: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
});