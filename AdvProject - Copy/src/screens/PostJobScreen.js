import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useAuth } from '../context/AuthContext';
import { createJob, updateJob, getJobById } from '../services/jobService';

export default function PostJobScreen({ route, navigation }) {
  const { user } = useAuth();
  const routeParams = route.params || {};
  const { jobId, jobData } = routeParams;
  const isEditing = !!jobId;

  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('');
  const [salary, setSalary] = useState('');
  const [description, setDescription] = useState('');
  const [requirements, setRequirements] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(false);

  useEffect(() => {
    // Reset form when route params change
    if (isEditing && jobId) {
      loadJobData();
    } else if (jobData) {
      // If jobData is passed directly, use it
      setTitle(jobData.title || '');
      setCompany(jobData.company || '');
      setLocation(jobData.location || '');
      setSalary(jobData.salary || '');
      setDescription(jobData.description || '');
      setRequirements(jobData.requirements || '');
    } else {
      // Reset form if no params (new job)
      setTitle('');
      setCompany('');
      setLocation('');
      setSalary('');
      setDescription('');
      setRequirements('');
    }
  }, [jobId, jobData]);

  // Reset form when screen is focused and not editing
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      // Only reset if we're not editing and there are no params
      if (!isEditing && !route.params) {
        setTitle('');
        setCompany('');
        setLocation('');
        setSalary('');
        setDescription('');
        setRequirements('');
        setLoading(false); // Also reset loading state
      }
    });
    return unsubscribe;
  }, [navigation, isEditing, route.params]);

  const loadJobData = async () => {
    setLoadingData(true);
    try {
      const job = await getJobById(jobId);
      setTitle(job.title || '');
      setCompany(job.company || '');
      setLocation(job.location || '');
      setSalary(job.salary || '');
      setDescription(job.description || '');
      setRequirements(job.requirements || '');
    } catch (error) {
      Alert.alert('Error', 'Failed to load job data');
      navigation.goBack();
    } finally {
      setLoadingData(false);
    }
  };

  const handleSubmit = async () => {
    if (!title || !company || !location || !description) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    // Prevent multiple submissions
    if (loading) {
      return;
    }

    setLoading(true);
    try {
      const jobDataToSave = {
        title,
        company,
        location,
        salary,
        description,
        requirements,
        postedBy: user.uid,
        postedByName: user.displayName || user.email,
      };

      if (isEditing) {
        await updateJob(jobId, jobDataToSave);
        setLoading(false); // Reset loading before navigation
        Alert.alert('Success', 'Job updated successfully!', [
          { text: 'OK', onPress: () => navigation.goBack() },
        ]);
      } else {
        await createJob(jobDataToSave);
        // Reset form immediately after successful creation
        setTitle('');
        setCompany('');
        setLocation('');
        setSalary('');
        setDescription('');
        setRequirements('');
        setLoading(false); // Reset loading before showing alert
        Alert.alert('Success', 'Job posted successfully!');
      }
    } catch (error) {
      console.error('Error saving job:', error);
      setLoading(false); // Reset loading on error
      Alert.alert('Error', 'Failed to save job');
    }
  };

  if (loadingData) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.form}>
          <Text style={styles.label}>Job Title *</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Software Engineer"
            value={title}
            onChangeText={setTitle}
          />

          <Text style={styles.label}>Company Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Tech Corp"
            value={company}
            onChangeText={setCompany}
          />

          <Text style={styles.label}>Location *</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., New York, NY"
            value={location}
            onChangeText={setLocation}
          />

          <Text style={styles.label}>Salary</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., $80,000 - $100,000"
            value={salary}
            onChangeText={setSalary}
          />

          <Text style={styles.label}>Job Description *</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Describe the job role and responsibilities..."
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={6}
            textAlignVertical="top"
          />

          <Text style={styles.label}>Requirements</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="List the required skills and qualifications..."
            value={requirements}
            onChangeText={setRequirements}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />

          <TouchableOpacity
            style={[styles.submitButton, loading && styles.submitButtonDisabled]}
            onPress={handleSubmit}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.submitButtonText}>
                {isEditing ? 'Update Job' : 'Post Job'}
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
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
  scrollContent: {
    padding: 20,
  },
  form: {
    width: '100%',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ddd',
    marginBottom: 8,
  },
  textArea: {
    minHeight: 100,
    paddingTop: 15,
  },
  submitButton: {
    backgroundColor: '#007AFF',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});




