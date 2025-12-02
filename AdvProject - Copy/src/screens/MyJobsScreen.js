import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  RefreshControl,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { getJobsByUserId, deleteJob } from '../services/jobService';
import { Ionicons } from '@expo/vector-icons';

export default function MyJobsScreen({ navigation }) {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Clear jobs immediately when user changes
  useEffect(() => {
    setJobs([]);
    setLoading(true);
  }, [user?.uid]);

  const loadJobs = async () => {
    // Don't load if user is not available
    if (!user || !user.uid) {
      setJobs([]);
      setLoading(false);
      setRefreshing(false);
      return;
    }

    try {
      const jobsData = await getJobsByUserId(user.uid);
      setJobs(jobsData);
    } catch (error) {
      console.error('Error loading jobs:', error);
      // Show helpful message for index errors
      if (error.message && error.message.includes('index')) {
        Alert.alert(
          'Index Required',
          'The database index is being created. This may take a few minutes. Please check the console for the index creation link, or wait and try again later.',
          [{ text: 'OK' }]
        );
      }
      // Clear jobs on error to avoid showing stale data
      setJobs([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    // Load jobs when screen is focused or when user changes
    if (user?.uid) {
      loadJobs();
    }
    const unsubscribe = navigation.addListener('focus', () => {
      if (user?.uid) {
        loadJobs();
      }
    });
    return unsubscribe;
  }, [navigation, user?.uid]);

  const onRefresh = () => {
    setRefreshing(true);
    loadJobs();
  };

  const handleDelete = (jobId) => {
    Alert.alert(
      'Delete Job',
      'Are you sure you want to delete this job posting?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteJob(jobId);
              loadJobs();
              Alert.alert('Success', 'Job deleted successfully');
            } catch (error) {
              Alert.alert('Error', 'Failed to delete job');
            }
          },
        },
      ]
    );
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'N/A';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString();
  };

  const renderJobItem = ({ item }) => (
    <TouchableOpacity
      style={styles.jobCard}
      onPress={() => navigation.navigate('JobDetail', { jobId: item.id })}
    >
      <View style={styles.jobHeader}>
        <View style={styles.jobHeaderLeft}>
          <Text style={styles.jobTitle}>{item.title}</Text>
          <Text style={styles.jobCompany}>{item.company}</Text>
        </View>
        <View style={styles.jobActions}>
          <TouchableOpacity
            style={styles.editButton}
            onPress={() => navigation.navigate('EditJob', { jobId: item.id, jobData: item })}
          >
            <Ionicons name="create-outline" size={20} color="#007AFF" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => handleDelete(item.id)}
          >
            <Ionicons name="trash-outline" size={20} color="#FF3B30" />
          </TouchableOpacity>
        </View>
      </View>
      <Text style={styles.jobLocation} numberOfLines={1}>
        <Ionicons name="location-outline" size={14} color="#666" /> {item.location}
      </Text>
      <Text style={styles.jobDate}>Posted: {formatDate(item.createdAt)}</Text>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={jobs}
        renderItem={renderJobItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="folder-outline" size={64} color="#ccc" />
            <Text style={styles.emptyText}>No jobs posted yet</Text>
            <Text style={styles.emptySubtext}>Post your first job to get started!</Text>
          </View>
        }
      />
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
  listContent: {
    padding: 15,
  },
  jobCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  jobHeaderLeft: {
    flex: 1,
  },
  jobTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  jobCompany: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '500',
  },
  jobActions: {
    flexDirection: 'row',
    gap: 10,
  },
  editButton: {
    padding: 4,
  },
  deleteButton: {
    padding: 4,
  },
  jobLocation: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  jobDate: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyText: {
    fontSize: 18,
    color: '#999',
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#ccc',
    marginTop: 8,
  },
});




