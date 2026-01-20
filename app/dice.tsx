import { useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import {
    Image,
    ImageBackground,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function DiceScreen() {
  const { type } = useLocalSearchParams();
  const diceType = parseInt(type as string) || 6;
  const [diceNumber, setDiceNumber] = useState(1);
  const [isRolling, setIsRolling] = useState(false);

  const diceImages = [
    'https://file.garden/aW9edqfqA36RH7gU/Dice1.png',
    'https://file.garden/aW9edqfqA36RH7gU/dice2.png',
    'https://file.garden/aW9edqfqA36RH7gU/dice3.png',
    'https://file.garden/aW9edqfqA36RH7gU/dice4.png',
    'https://file.garden/aW9edqfqA36RH7gU/dice5.png',
    'https://file.garden/aW9edqfqA36RH7gU/dice6.png',
  ];

  const rollDice = () => {
    if (isRolling) return;
    
    setIsRolling(true);
    
    // Animation
    let counter = 0;
    const interval = setInterval(() => {
      const randomNum = Math.floor(Math.random() * diceType) + 1;
      setDiceNumber(randomNum);
      counter++;
      
      if (counter > 8) {
        clearInterval(interval);
        const finalNum = Math.floor(Math.random() * diceType) + 1;
        setDiceNumber(finalNum);
        setIsRolling(false);
      }
    }, 100);
  };

  return (
    <ImageBackground
      source={{ uri: 'https://file.garden/aW9edqfqA36RH7gU/jhjhj.jpg' }}
      style={styles.background}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>ROLL THE DICE OF DESTINY!</Text>
          
          <View style={styles.diceContainer}>
            {diceType === 6 ? (
              <Image
                source={{ uri: diceImages[diceNumber - 1] }}
                style={styles.diceImage}
                resizeMode="contain"
              />
            ) : (
              <Text style={styles.diceFace}>
                {diceNumber}
              </Text>
            )}
          </View>
          
          <TouchableOpacity
            style={[styles.rollButton, isRolling && styles.rollButtonDisabled]}
            onPress={rollDice}
            disabled={isRolling}
            activeOpacity={0.7}
          >
            <Text style={styles.rollButtonText}>
              {isRolling ? 'ROLLING...' : 'ROLL FOR TREASURE!'}
            </Text>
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
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: '900',
    color: '#FFD700',
    marginBottom: 40,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 6,
    letterSpacing: 2,
  },
  diceContainer: {
    width: 150,
    height: 150,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
    borderWidth: 3,
    borderColor: '#FFD700',
  },
  diceImage: {
    width: 120,
    height: 120,
  },
  diceFace: {
    fontSize: 80,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
  rollButton: {
    backgroundColor: '#FF4500',
    paddingVertical: 15,
    paddingHorizontal: 50,
    borderRadius: 25,
    marginBottom: 15,
    width: 250,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFD700',
  },
  rollButtonDisabled: {
    opacity: 0.5,
  },
  rollButtonText: {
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