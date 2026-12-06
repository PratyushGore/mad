//App.js
import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
export default function App() {
    return (
        <View style={styles.container}>
            <Image
                source={{ uri: 'https://reactnative.dev/img/tiny_logo.png' }}
                style={styles.logo}
            />
            <Text style={styles.title}>
                Welcome to React Native!
            </Text>
            <Text style={styles.subtitle}>
                Learn and Build Mobile Applications
            </Text>
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ffffff',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    logo: {
        width: 100,
        height: 100,
        marginBottom: 25,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#1c1e21',
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        color: '#606770',
        marginTop: 12,
        textAlign: 'center',
    },
})


/*
============================================================
HOW TO RUN THIS FILE (1.js - Welcome Screen)
============================================================
1. Create a blank Expo project (if not already created):
   npx create-expo-app@latest mad-exam --template blank
   cd mad-exam

2. Extra packages required:
   None (uses built-in react & react-native)

3. Setup:
   - Copy all code above into App.js

4. Start the app:
   npx expo start -c

5. Notes:
   - Press 'a' for Android Emulator or scan the QR code with Expo Go.
   - Internet connection is required to load the remote logo image.
============================================================
*/
