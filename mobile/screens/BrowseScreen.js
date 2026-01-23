import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  RefreshControl,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { movieAPI, authAPI } from '../services/api';

export default function BrowseScreen({ navigation }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [userRole, setUserRole] = useState('');

  useEffect(() => {
    checkUserRole();
    fetchMovies();
  }, []);

  const checkUserRole = async () => {
    try {
      // Get fresh user data from API
      const response = await authAPI.getMe();
      const user = response.data.user;

      console.log('User role:', user.role); // Debug log

      setUserRole(user.role);
      setIsAdmin(user.role === 'admin');

      // Update stored user data
      await AsyncStorage.setItem('user', JSON.stringify(user));
    } catch (error) {
      console.error('Error checking user role:', error);

      // Fallback: check local storage
      try {
        const userStr = await AsyncStorage.getItem('user');
        if (userStr) {
          const user = JSON.parse(userStr);
          console.log('Fallback user role:', user.role);
          setUserRole(user.role);
          setIsAdmin(user.role === 'admin');
        }
      } catch (e) {
        console.error('Fallback error:', e);
      }
    }
  };

  const fetchMovies = async () => {
    try {
      const response = await movieAPI.getAll();
      setMovies(response.data);
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch movies');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchMovies();
  };

  const renderMovie = ({ item }) => (
    <TouchableOpacity
      style={styles.movieCard}
      onPress={() => navigation.navigate('MovieDetails', { movieId: item._id })}
    >
      <View style={styles.movieHeader}>
        <Text style={styles.movieTitle} numberOfLines={1}>
          {item.title}
        </Text>
        <View style={styles.ratingBadge}>
          <Text style={styles.ratingText}>
            ⭐ {item.averageRating > 0 ? item.averageRating.toFixed(1) : 'N/A'}
          </Text>
        </View>
      </View>

      <Text style={styles.movieInfo}>
        {item.year} • {item.genre}
      </Text>
      <Text style={styles.movieDirector}>
        Director: {item.director}
      </Text>
      <Text style={styles.movieSynopsis} numberOfLines={2}>
        {item.synopsis}
      </Text>
      <Text style={styles.movieReviews}>
        {item.totalReviews} {item.totalReviews === 1 ? 'review' : 'reviews'}
      </Text>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <Text>Loading movies...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={movies}
        renderItem={renderMovie}
        keyExtractor={(item) => item._id}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No movies yet</Text>
            <Text style={styles.emptySubtext}>
              {isAdmin ? 'Add the first movie!' : 'Check back soon!'}
            </Text>
          </View>
        }
      />

      {/* Debug: Show user role */}
      {__DEV__ && (
        <View style={styles.debugBadge}>
          <Text style={styles.debugText}>Role: {userRole || 'unknown'}</Text>
        </View>
      )}

      {/* Show + button ONLY for admins */}
      {isAdmin && (
        <TouchableOpacity
          style={styles.fab}
          onPress={() => navigation.navigate('AddMovie')}
        >
          <Text style={styles.fabText}>+</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContainer: {
    padding: 15,
  },
  movieCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  movieHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  movieTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    marginRight: 10,
  },
  ratingBadge: {
    backgroundColor: '#FFD700',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
  },
  movieInfo: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  movieDirector: {
    fontSize: 14,
    color: '#444',
    marginBottom: 8,
  },
  movieSynopsis: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 8,
  },
  movieReviews: {
    fontSize: 12,
    color: '#999',
  },
  emptyContainer: {
    alignItems: 'center',
    marginTop: 100,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#999',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#ccc',
  },
  debugBadge: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: 'rgba(0,0,0,0.7)',
    padding: 8,
    borderRadius: 5,
  },
  debugText: {
    color: '#fff',
    fontSize: 12,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 8,
  },
  fabText: {
    fontSize: 32,
    color: '#fff',
    fontWeight: '300',
  },
});