import React, { useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity, } from 'react-native';

const JOKE_API = 'https://official-joke-api.appspot.com/random_joke';

export default function App() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGetJoke = () => {
    setLoading(true);
    setError('');
    setJoke(null);

    fetch(JOKE_API)
      .then((response) => response.json())
      .then((data) => {
        setJoke(data);
      })
      .catch(() => {
        setError('Could not load a joke. Please try again.');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Random Joke App</Text>
      <TouchableOpacity
        style={styles.button}
        activeOpacity={0.8}
        onPress={handleGetJoke}
      >
        <Text style={styles.buttonText}>
          {loading ? 'Loading...' : 'Tap to Get a Joke'}
        </Text>
      </TouchableOpacity>

      {loading && (
        <View style={styles.progressContainer}>
          <View style={styles.progressBarBackground}>
            <View style={styles.progressBarFill} />
          </View>
          <View style={styles.progressRow}>
            <ActivityIndicator size="small" />
            <Text style={styles.progressText}>Grabbing a funny joke...</Text>
          </View>
        </View>
      )}

      {error !== '' && <Text style={styles.errorText}>{error}</Text>}

      {joke && !loading && (
        <View style={styles.jokeCard}>
          <Text style={styles.jokeSetup}>{joke.setup}</Text>
          <Text style={styles.jokePunchline}>{joke.punchline}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 16,
    backgroundColor: '#ecf0f1',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
  },
  button: {
    backgroundColor: 'purple',
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginBottom: 16,
    alignItems: 'center',
    elevation: 2,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  progressContainer: {
    marginBottom: 16,
  },
  progressBarBackground: {
    height: 8,
    borderRadius: 4,
    backgroundColor: '#dcdcdc',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    width: '100%',
    backgroundColor: 'purple',
  },
  progressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    justifyContent: 'center',
  },
  progressText: {
    marginLeft: 8,
    fontSize: 14,
  },
  jokeCard: {
    marginTop: 16,
    padding: 16,
    borderRadius: 10,
    backgroundColor: 'purple',
  },
  jokeSetup: {
    color: 'white',
    fontSize: 16,
    marginBottom: 8,
  },
  jokePunchline: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  errorText: {
    color: 'red',
    marginTop: 8,
    textAlign: 'center',
  },
});