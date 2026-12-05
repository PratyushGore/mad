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