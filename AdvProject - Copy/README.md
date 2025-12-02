# WorkConnect

A mini job posting and hiring platform built with React Native and Firebase.

## Features

- 🔐 **Authentication**: User registration and login with Firebase Auth
- 📝 **Job Posting**: Create, read, update, and delete job postings
- 🔍 **Job Discovery**: Browse all available job postings
- 📋 **Applications**: Apply for jobs and manage applications
- 👤 **Profile Management**: User profile and settings
- 🎨 **Modern UI**: Clean and intuitive user interface

## Tech Stack

- **React Native** with Expo
- **Firebase** (Authentication & Firestore)
- **React Navigation** (Stack & Tab Navigation)
- **Expo Vector Icons**

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)
- Firebase account

### Installation

1. **Clone the repository**
   ```bash
   cd AdvProject
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure Firebase**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project or use an existing one
   - Enable Authentication (Email/Password)
   - Create a Firestore database
   - Get your Firebase configuration
   - Update `src/config/firebase.js` with your Firebase config:
     ```javascript
     const firebaseConfig = {
       apiKey: "YOUR_API_KEY",
       authDomain: "YOUR_AUTH_DOMAIN",
       projectId: "YOUR_PROJECT_ID",
       storageBucket: "YOUR_STORAGE_BUCKET",
       messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
       appId: "YOUR_APP_ID"
     };
     ```

4. **Set up Firestore Security Rules**
   ```javascript
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /jobs/{jobId} {
         allow read: if true;
         allow create: if request.auth != null;
         allow update, delete: if request.auth != null && request.auth.uid == resource.data.postedBy;
       }
       match /applications/{applicationId} {
         allow read: if request.auth != null && 
           (request.auth.uid == resource.data.applicantId || 
            request.auth.uid == resource.data.jobOwnerId);
         allow create: if request.auth != null;
         allow update: if request.auth != null && 
           request.auth.uid == resource.data.jobOwnerId;
       }
     }
   }
   ```

5. **Run the app**
   ```bash
   npm start
   ```

   Then:
   - Press `a` for Android emulator
   - Press `i` for iOS simulator
   - Scan QR code with Expo Go app on your phone

## Project Structure

```
AdvProject/
├── App.js                 # Main app component with navigation
├── app.json              # Expo configuration
├── package.json          # Dependencies
├── src/
│   ├── config/
│   │   └── firebase.js   # Firebase configuration
│   ├── context/
│   │   └── AuthContext.js # Authentication context
│   ├── services/
│   │   └── jobService.js  # CRUD operations for jobs
│   └── screens/
│       ├── LoginScreen.js
│       ├── RegisterScreen.js
│       ├── JobListScreen.js
│       ├── JobDetailScreen.js
│       ├── PostJobScreen.js
│       ├── MyJobsScreen.js
│       ├── ApplicationsScreen.js
│       └── ProfileScreen.js
└── README.md
```

## Features Breakdown

### Authentication
- User registration with email and password
- User login
- Persistent authentication state
- Sign out functionality

### Job Management
- **Create**: Post new job listings with title, company, location, salary, description, and requirements
- **Read**: View all jobs, job details, and user's own jobs
- **Update**: Edit existing job postings
- **Delete**: Remove job postings

### Applications
- Apply for jobs
- View sent applications
- View received applications (for job posters)
- Accept/reject applications
- Track application status (pending, accepted, rejected)

### Navigation
- Bottom tab navigation for main screens
- Stack navigation for authentication and job details
- Smooth transitions and navigation flow

## Usage

1. **Register/Login**: Create an account or login with existing credentials
2. **Browse Jobs**: View all available job postings on the Jobs tab
3. **Post a Job**: Navigate to Post Job tab to create a new job listing
4. **Apply**: Tap on any job to view details and apply
5. **Manage Jobs**: View and manage your posted jobs in My Jobs tab
6. **Applications**: Track your applications and manage received applications
7. **Profile**: View profile information and sign out

## Firebase Collections

### `jobs`
- `title` (string)
- `company` (string)
- `location` (string)
- `salary` (string)
- `description` (string)
- `requirements` (string)
- `postedBy` (string - user ID)
- `postedByName` (string)
- `createdAt` (timestamp)
- `updatedAt` (timestamp)

### `applications`
- `jobId` (string)
- `applicantId` (string - user ID)
- `applicantName` (string)
- `jobTitle` (string)
- `company` (string)
- `status` (string - 'pending', 'accepted', 'rejected')
- `createdAt` (timestamp)
- `updatedAt` (timestamp)

## License

This project is open source and available under the MIT License.
