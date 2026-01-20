import { Link } from 'expo-router';
import React from 'react';
import {
    ImageBackground,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

export default function ExploreScreen() {
  return (
    <ImageBackground
      source={{ uri: 'https://file.garden/aW9edqfqA36RH7gU/jhjhj.jpg' }}
      style={styles.background}
    >
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.title}>Dice Types</Text>
          
          <View style={styles.diceGrid}>
            <Link href="/dice?type=6" asChild>
              <View style={styles.diceCard}>
                <Text style={styles.diceEmoji}>⚄</Text>
                <Text style={styles.diceName}>6-Sided</Text>
                <Text style={styles.diceDesc}>Standard Dice</Text>
              </View>
            </Link>
            
            <Link href="/dice?type=10" asChild>
              <View style={styles.diceCard}>
                <Text style={styles.diceEmoji}>0-9</Text>
                <Text style={styles.diceName}>10-Sided</Text>
                <Text style={styles.diceDesc}>Percentile Dice</Text>
              </View>
            </Link>
            
            <Link href="/dice?type=20" asChild>
              <View style={styles.diceCard}>
                <Text style={styles.diceEmoji}>D20</Text>
                <Text style={styles.diceName}>20-Sided</Text>
                <Text style={styles.diceDesc}>D&D Dice</Text>
              </View>
            </Link>
          </View>
          
          <View style={styles.statsSection}>
            <Text style={styles.sectionTitle}>Roll Statistics</Text>
            <Text style={styles.statsText}>Total Rolls: 0</Text>
            <Text style={styles.statsText}>Most Rolled: 6</Text>
            <Text style={styles.statsText}>Least Rolled: 1</Text>
          </View>
        </ScrollView>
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
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 30,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
  },
  diceGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 40,
  },
  diceCard: {
    width: '48%',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 15,
    padding: 20,
    alignItems: 'center',
    marginBottom: 15,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    borderWidth: 2,
    borderColor: '#FFD700',
  },
  diceEmoji: {
    fontSize: 40,
    marginBottom: 10,
    textAlign: 'center',
  },
  diceName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
    textAlign: 'center',
  },
  diceDesc: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
  },
  statsSection: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 15,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    borderWidth: 2,
    borderColor: '#FFD700',
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FF4500',
    marginBottom: 15,
    textAlign: 'center',
  },
  statsText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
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