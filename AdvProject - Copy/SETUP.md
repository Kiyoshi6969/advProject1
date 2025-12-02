# Quick Setup Guide

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Set Up Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" or select an existing project
3. Follow the setup wizard

### Enable Authentication

1. In Firebase Console, go to **Authentication** > **Sign-in method**
2. Enable **Email/Password** provider
3. Click **Save**

### Create Firestore Database

1. Go to **Firestore Database** in Firebase Console
2. Click **Create database**
3. Start in **test mode** (you can update security rules later)
4. Choose a location for your database
5. Click **Enable**

### Get Firebase Configuration

1. Go to **Project Settings** (gear icon)
2. Scroll down to **Your apps** section
3. Click the **Web** icon (`</>`) to add a web app
4. Register your app (you can name it "WorkConnect")
5. Copy the Firebase configuration object

### Update Firebase Config

Open `src/config/firebase.js` and replace the placeholder values:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",           // Replace with your actual API key
  authDomain: "YOUR_AUTH_DOMAIN",   // Replace with your auth domain
  projectId: "YOUR_PROJECT_ID",     // Replace with your project ID
  storageBucket: "YOUR_STORAGE_BUCKET", // Replace with your storage bucket
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID", // Replace
  appId: "YOUR_APP_ID"              // Replace with your app ID
};
```

### Set Up Firestore Security Rules

1. Go to **Firestore Database** > **Rules** tab
2. Replace the default rules with:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Jobs collection
    match /jobs/{jobId} {
      allow read: if true;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null && 
        request.auth.uid == resource.data.postedBy;
    }
    
    // Applications collection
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

3. Click **Publish**

## Step 3: Run the App

```bash
npm start
```

This will start the Expo development server. You can then:

- Press `a` to open in Android emulator
- Press `i` to open in iOS simulator
- Scan the QR code with Expo Go app on your phone

## Troubleshooting

### "Firebase: Error (auth/invalid-api-key)"
- Make sure you've updated the Firebase config in `src/config/firebase.js`
- Verify your API key is correct in Firebase Console

### "Firestore permission denied"
- Check your Firestore security rules
- Make sure you're logged in when trying to create/update documents

### App crashes on startup
- Make sure all dependencies are installed: `npm install`
- Clear cache: `expo start -c`
- Check that Firebase config is properly set

### Navigation errors
- Make sure you've installed all navigation dependencies
- Try deleting `node_modules` and running `npm install` again

## Testing the App

1. **Register a new account** with email and password
2. **Post a job** from the "Post Job" tab
3. **Browse jobs** from the "Jobs" tab
4. **Apply for a job** by clicking on a job and pressing "Apply Now"
5. **View your applications** in the "Applications" tab
6. **Manage your jobs** in the "My Jobs" tab

## Next Steps

- Customize the UI colors and styling
- Add more job fields (job type, experience level, etc.)
- Implement search and filter functionality
- Add push notifications for new applications
- Add resume upload functionality
- Implement messaging between employers and applicants







