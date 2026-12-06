//Install AsyncStorage
//npx expo install @react-native-async-storage/async-storage

//app.js
import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    Button,
    StyleSheet,
    Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
export default function App() {
    const [name, setName] = useState('');
    const [savedName, setSavedName] = useState('');
    const savePreference = async () => {
        if (!name.trim()) {
            Alert.alert('Please enter your name');
            return;
        }
        await AsyncStorage.setItem('username', name);
        Alert.alert('Preference saved successfully');
    };
    const retrievePreference = async () => {
        const value = await AsyncStorage.getItem('username');
        if (value !== null) {
            setSavedName(value);
        } else {
            Alert.alert('No saved preference found');
        }
    };
    const deletePreference = async () => {
        await AsyncStorage.removeItem('username');
        setSavedName('');
        setName('');
        Alert.alert('Preference deleted successfully');
    };

    return (
        <View style={styles.container}>
            <Text style={styles.heading}>User Preferences</Text>
            <TextInput
                style={styles.input}
                placeholder="Enter your name"
                value={name}
                onChangeText={setName}
            />
            <Button title="Save Preference" onPress={savePreference} />
            <View style={styles.button}>
                <Button
                    title="Retrieve Preference"
                    onPress={retrievePreference}
                />
            </View>
            <View style={styles.button}>
                <Button
                    title="Delete Preference"
                    onPress={deletePreference}
                />
            </View>
            <Text style={styles.result}>
                Saved Name: {savedName || 'None'}
            </Text>
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 20,
    },
    heading: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 25,
    },
    input: {
        borderWidth: 1,
        borderColor: 'gray',

        padding: 12,
        marginBottom: 15,
        borderRadius: 5,
    },
    button: {
        marginTop: 12,
    },
    result: {
        fontSize: 18,
        marginTop: 25,
        textAlign: 'center',
    },
});


/*
============================================================
HOW TO RUN THIS FILE (8.js - AsyncStorage User Preferences)
============================================================
1. Create a blank Expo project (if not already created):
   npx create-expo-app@latest mad-exam --template blank
   cd mad-exam

2. Install required packages:
   npx expo install @react-native-async-storage/async-storage

3. Setup:
   - Copy all code above into App.js

4. Start the app:
   npx expo start -c

5. Notes:
   - Run on Android Emulator or physical device with Expo Go (Alert.alert does not show on Web).
============================================================
*/
