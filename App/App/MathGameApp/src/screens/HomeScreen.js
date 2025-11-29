import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const gameModes = [
    { id: 'mcq', title: 'MCQ Challenge', color: '#00E5FF' },
    { id: 'truefalse', title: 'True or False', color: '#2EFFA8' },
    { id: 'puzzle', title: 'Brain Puzzles', color: '#A66BFF' },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Math Wizards</Text>
      <Text style={styles.subtitle}>Choose your challenge!</Text>
      
      <View style={styles.modesContainer}>
        {gameModes.map((mode) => (
          <TouchableOpacity
            key={mode.id}
            style={[styles.modeButton, { borderColor: mode.color }]}
            onPress={() => navigation.navigate('Game', { mode: mode.id })}
            activeOpacity={0.7}
          >
            <Text style={[styles.modeText, { color: mode.color }]}>{mode.title}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontFamily: 'Poppins-Bold',
    fontSize: 48,
    color: '#FFFFFF',
    marginBottom: 10,
    textShadowColor: 'rgba(0, 229, 255, 0.7)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  subtitle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 18,
    color: '#A0A0A0',
    marginBottom: 50,
  },
  modesContainer: {
    width: '100%',
    maxWidth: 400,
  },
  modeButton: {
    backgroundColor: 'rgba(30, 30, 46, 0.8)',
    borderWidth: 2,
    borderRadius: 25,
    paddingVertical: 20,
    marginVertical: 10,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
  },
  modeText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 22,
  },
});

export default HomeScreen;
