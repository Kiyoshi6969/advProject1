import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  getDocs, 
  getDoc,
  query, 
  where, 
  orderBy,
  Timestamp 
} from 'firebase/firestore';
import { db } from '../config/firebase';

const JOBS_COLLECTION = 'jobs';
const APPLICATIONS_COLLECTION = 'applications';

// Create a new job posting
export const createJob = async (jobData) => {
  try {
    const jobWithTimestamp = {
      ...jobData,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    };
    const docRef = await addDoc(collection(db, JOBS_COLLECTION), jobWithTimestamp);
    return docRef.id;
  } catch (error) {
    console.error('Error creating job:', error);
    throw error;
  }
};

// Get all jobs
export const getAllJobs = async () => {
  try {
    const q = query(
      collection(db, JOBS_COLLECTION),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error getting jobs:', error);
    throw error;
  }
};

// Get a single job by ID
export const getJobById = async (jobId) => {
  try {
    const docRef = doc(db, JOBS_COLLECTION, jobId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    } else {
      throw new Error('Job not found');
    }
  } catch (error) {
    console.error('Error getting job:', error);
    throw error;
  }
};

// Get jobs posted by a specific user
export const getJobsByUserId = async (userId) => {
  try {
    // Try with orderBy first (requires index)
    const q = query(
      collection(db, JOBS_COLLECTION),
      where('postedBy', '==', userId),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    // If index error, fetch without orderBy and sort in JavaScript
    if (error.code === 'failed-precondition' && error.message.includes('index')) {
      console.log('Index not ready, fetching without orderBy and sorting in memory...');
      try {
        const q = query(
          collection(db, JOBS_COLLECTION),
          where('postedBy', '==', userId)
        );
        const querySnapshot = await getDocs(q);
        const jobs = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        
        // Sort by createdAt descending in JavaScript
        jobs.sort((a, b) => {
          const dateA = a.createdAt?.toDate ? a.createdAt.toDate() : new Date(a.createdAt || 0);
          const dateB = b.createdAt?.toDate ? b.createdAt.toDate() : new Date(b.createdAt || 0);
          return dateB.getTime() - dateA.getTime();
        });
        
        return jobs;
      } catch (fallbackError) {
        console.error('Error fetching jobs without orderBy:', fallbackError);
        throw fallbackError;
      }
    }
    console.error('Error getting user jobs:', error);
    throw error;
  }
};

// Update a job
export const updateJob = async (jobId, jobData) => {
  try {
    const jobRef = doc(db, JOBS_COLLECTION, jobId);
    await updateDoc(jobRef, {
      ...jobData,
      updatedAt: Timestamp.now(),
    });
  } catch (error) {
    console.error('Error updating job:', error);
    throw error;
  }
};

// Delete a job
export const deleteJob = async (jobId) => {
  try {
    await deleteDoc(doc(db, JOBS_COLLECTION, jobId));
  } catch (error) {
    console.error('Error deleting job:', error);
    throw error;
  }
};

// Apply for a job
export const applyForJob = async (applicationData) => {
  try {
    const applicationWithTimestamp = {
      ...applicationData,
      createdAt: Timestamp.now(),
      status: 'pending',
    };
    const docRef = await addDoc(collection(db, APPLICATIONS_COLLECTION), applicationWithTimestamp);
    return docRef.id;
  } catch (error) {
    console.error('Error applying for job:', error);
    throw error;
  }
};

// Get applications for a specific job
export const getApplicationsByJobId = async (jobId) => {
  try {
    const q = query(
      collection(db, APPLICATIONS_COLLECTION),
      where('jobId', '==', jobId),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error getting applications:', error);
    // If it's an index error, extract the URL and provide helpful message
    if (error.code === 'failed-precondition' && error.message.includes('index')) {
      const indexUrlMatch = error.message.match(/https:\/\/[^\s]+/);
      if (indexUrlMatch) {
        console.error('Index required. Create it at:', indexUrlMatch[0]);
        console.error('Copy this URL and open it in your browser to create the index.');
      }
      throw new Error('Database index is being created. Please wait a few minutes and try again. Check the console for the index creation link.');
    }
    throw error;
  }
};

// Get applications by user
export const getApplicationsByUserId = async (userId) => {
  try {
    const q = query(
      collection(db, APPLICATIONS_COLLECTION),
      where('applicantId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error getting user applications:', error);
    // If it's an index error, extract the URL and provide helpful message
    if (error.code === 'failed-precondition' && error.message.includes('index')) {
      const indexUrlMatch = error.message.match(/https:\/\/[^\s]+/);
      if (indexUrlMatch) {
        console.error('Index required. Create it at:', indexUrlMatch[0]);
        console.error('Copy this URL and open it in your browser to create the index.');
      }
      throw new Error('Database index is being created. Please wait a few minutes and try again. Check the console for the index creation link.');
    }
    throw error;
  }
};

// Update application status
export const updateApplicationStatus = async (applicationId, status) => {
  try {
    const applicationRef = doc(db, APPLICATIONS_COLLECTION, applicationId);
    await updateDoc(applicationRef, {
      status: status,
      updatedAt: Timestamp.now(),
    });
  } catch (error) {
    console.error('Error updating application status:', error);
    throw error;
  }
};






