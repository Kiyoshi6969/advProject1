# Expo Go Troubleshooting Guide

## "Something went wrong" Error - Common Fixes

### 1. Clear Cache and Restart
```bash
npx expo start --clear
```
This clears the Metro bundler cache and can resolve many issues.

### 2. Use Tunnel Mode
If you're having network connectivity issues, try tunnel mode:
```bash
npx expo start --tunnel
```
Then scan the new QR code. This works even if your phone and computer are on different networks.

### 3. Check Network Connection
- Ensure both your computer and phone are on the same Wi-Fi network (if using LAN mode)
- Try switching to tunnel mode if networks are different
- Disable VPN if you're using one

### 4. Update Expo Go App
Make sure the Expo Go app on your phone is updated to the latest version from:
- **iOS**: App Store
- **Android**: Google Play Store

### 5. Restart Development Server
1. Stop the current server (Ctrl+C)
2. Run `npm start` or `npx expo start` again
3. Scan the QR code again

### 6. Check for JavaScript Errors
Look at the terminal/console output for any error messages. Common issues:
- Missing dependencies: Run `npm install`
- Syntax errors in code
- Firebase configuration issues

### 7. Reinstall Dependencies
If nothing else works:
```bash
rm -rf node_modules
npm install
npx expo start --clear
```

### 8. Check Asset Files
Make sure all asset files referenced in `app.json` exist:
- `./assets/icon.png`
- `./assets/splash.png`
- `./assets/adaptive-icon.png`
- `./assets/favicon.png`

If missing, placeholder assets have been created, but you should replace them with proper images.

### 9. Firebase Configuration
Verify your Firebase config in `src/config/firebase.js` is correct and Firebase services are enabled:
- Authentication (Email/Password)
- Firestore Database

### 10. Check Expo SDK Compatibility
Your project uses Expo SDK 49. Make sure your Expo Go app supports this version.

## Still Having Issues?

1. Check the Expo documentation: https://docs.expo.dev/
2. Search Expo forums: https://forums.expo.dev/
3. Check GitHub issues: https://github.com/expo/expo/issues

