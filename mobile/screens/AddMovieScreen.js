import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { movieAPI } from '../services/api';

export default function AddMovieScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [year, setYear] = useState('');
  const [genre, setGenre] = useState('');
  const [director, setDirector] = useState('');
  const [cast, setCast] = useState('');
  const [synopsis, setSynopsis] = useState('');
  const [posterUrl, setPosterUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAddMovie = async () => {
    if (!title || !year || !genre || !director || !synopsis) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    const yearNum = parseInt(year);
    if (isNaN(yearNum) || yearNum < 1800 || yearNum > new Date().getFullYear() + 5) {
      Alert.alert('Error', 'Please enter a valid year');
      return;
    }

    setLoading(true);
    try {
      const castArray = cast
        .split(',')
        .map(actor => actor.trim())
        .filter(actor => actor.length > 0);

      await movieAPI.create({
        title,
        year: yearNum,
        genre,
        director,
        cast: castArray,
        synopsis,
        posterUrl: posterUrl || '',
      });

      Alert.alert('Success', 'Movie added successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (error) {
      Alert.alert('Error', error.response?.data?.message || 'Failed to add movie');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.content}>
          <Text style={styles.label}>Title *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter movie title"
            value={title}
            onChangeText={setTitle}
          />

          <Text style={styles.label}>Year *</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., 2024"
            value={year}
            onChangeText={setYear}
            keyboardType="numeric"
          />

          <Text style={styles.label}>Genre *</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Action, Drama, Comedy"
            value={genre}
            onChangeText={setGenre}
          />

          <Text style={styles.label}>Director *</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter director name"
            value={director}
            onChangeText={setDirector}
          />

          <Text style={styles.label}>Cast (comma-separated)</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Actor 1, Actor 2, Actor 3"
            value={cast}
            onChangeText={setCast}
          />

          <Text style={styles.label}>Synopsis *</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Enter movie synopsis"
            value={synopsis}
            onChangeText={setSynopsis}
            multiline
            numberOfLines={4}
          />

          <Text style={styles.label}>Poster URL (optional)</Text>
          <TextInput
            style={styles.input}
            placeholder="https://example.com/poster.jpg"
            value={posterUrl}
            onChangeText={setPosterUrl}
            autoCapitalize="none"
          />

          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleAddMovie}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? 'Adding Movie...' : 'Add Movie'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    padding: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 20,
    fontSize: 16,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
  },
  buttonDisabled: {
    backgroundColor: '#999',
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
  },
});
