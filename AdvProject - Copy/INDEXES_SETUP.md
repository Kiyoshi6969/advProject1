# Firestore Indexes Setup Guide

Your app requires **3 composite indexes** to be created in Firestore. These indexes are needed for queries that filter and order by different fields.

## Required Indexes

### Index 1: Applications by Applicant ID
- **Collection**: `applications`
- **Fields**:
  - `applicantId` (Ascending)
  - `createdAt` (Descending)
- **Used by**: `getApplicationsByUserId()` - Shows applications sent by a user

### Index 2: Applications by Job ID
- **Collection**: `applications`
- **Fields**:
  - `jobId` (Ascending)
  - `createdAt` (Descending)
- **Used by**: `getApplicationsByJobId()` - Shows applications received for a specific job

### Index 3: Jobs by Posted By
- **Collection**: `jobs`
- **Fields**:
  - `postedBy` (Ascending)
  - `createdAt` (Descending)
- **Used by**: `getJobsByUserId()` - Shows jobs posted by a specific user

## Quick Setup Options

### Option 1: Click Error Links (Easiest)
When you see index errors in your console, they include direct links. Copy and open each URL in your browser:

1. **For Applications (applicantId)**:
   ```
   https://console.firebase.google.com/v1/r/project/advproject-1bb93/firestore/indexes?create_composite=...
   ```
   (Copy from console error message)

2. **For Applications (jobId)**:
   ```
   https://console.firebase.google.com/v1/r/project/advproject-1bb93/firestore/indexes?create_composite=...
   ```
   (Copy from console error message)

3. **For Jobs (postedBy)**:
   ```
   https://console.firebase.google.com/v1/r/project/advproject-1bb93/firestore/indexes?create_composite=...
   ```
   (Copy from console error message)

### Option 2: Create Manually in Firebase Console

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select project: **advproject-1bb93**
3. Navigate to **Firestore Database** → **Indexes** tab
4. Click **"Create Index"**
5. For each index above, configure the collection and fields, then click **"Create"**

### Option 3: Deploy with Firebase CLI

If you have Firebase CLI installed and your project is initialized:

```bash
firebase deploy --only firestore:indexes
```

This will use the `firestore.indexes.json` file in your project root.

## Important Notes

- **Index building takes time**: After creating an index, it may take 2-5 minutes to build, depending on your data size
- **Check status**: In Firebase Console → Indexes tab, you can see the status:
  - 🟡 **Building**: Index is being created
  - 🟢 **Enabled**: Index is ready to use
- **Your app will show helpful errors**: The app now detects index errors and shows user-friendly messages while indexes are being built

## Verification

Once all indexes are enabled:
- ✅ Applications screen will load without errors
- ✅ My Jobs screen will load without errors
- ✅ Job details will load application data correctly

## Troubleshooting

**If indexes are still showing as "Building" after 10 minutes:**
- Check if you have data in the collections (indexes build faster with less data)
- Try creating indexes one at a time
- Check Firebase Console for any error messages

**If errors persist:**
- Verify you're using the correct project ID
- Check that Firestore is enabled in your Firebase project
- Ensure your security rules allow the queries


