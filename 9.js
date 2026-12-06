//app.js
import React, { useRef, useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Image,
    Alert,
    ScrollView,
    StatusBar,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
export default function App() {
    const [permission, requestPermission] = useCameraPermissions();
    const [cameraOpen, setCameraOpen] = useState(false);
    const [photoUri, setPhotoUri] = useState(null);
    const cameraRef = useRef(null);
    const openCamera = async () => {
        if (!permission?.granted) {
            const result = await requestPermission();
            if (!result.granted) {
                Alert.alert(
                    'Camera Permission Required',
                    'Please allow camera access to use this feature.'
                );
                return;
            }
        }
        setPhotoUri(null);
        setCameraOpen(true);
    };
    const takePhoto = async () => {
        try {
            if (!cameraRef.current) return;
            const photo = await cameraRef.current.takePictureAsync({
                quality: 0.8,
            });
            if (photo?.uri) {
                setPhotoUri(photo.uri);
                setCameraOpen(false);

            }
        } catch (error) {
            Alert.alert('Camera Error', 'Unable to capture the photo.');
        }
    };
    if (!permission) {
        return (
            <View style={styles.center}>
                <Text style={styles.message}>
                    Checking camera permission...
                </Text>
            </View>
        );
    }
    if (cameraOpen) {
        return (
            <View style={styles.cameraContainer}>
                <StatusBar hidden />
                <CameraView
                    ref={cameraRef}
                    style={styles.camera}
                    facing="back"
                />
                <View style={styles.cameraControls}>
                    <TouchableOpacity
                        style={styles.captureButton}
                        onPress={takePhoto}
                    >
                        <View style={styles.captureInner} />
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.cancelButton}
                        onPress={() => setCameraOpen(false)}
                    >
                        <Text style={styles.buttonText}>Cancel</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    }
    return (
        <ScrollView
            style={styles.container}
            contentContainerStyle={styles.content}
        >
            <StatusBar

                barStyle="light-content"
                backgroundColor="#4338CA"
            />
            <View style={styles.header}>
                <Text style={styles.heading}>Device Camera App</Text>
                <Text style={styles.subtitle}>
                    Lab 9: Accessing device features
                </Text>
            </View>
            <View style={styles.card}>
                <Text style={styles.cameraIcon}> </Text>
                <Text style={styles.cardTitle}>Camera Access</Text>
                <Text style={styles.description}>
                    Open the device camera, capture a photograph, and
                    preview it in the application.
                </Text>
                <TouchableOpacity
                    style={styles.primaryButton}
                    onPress={openCamera}
                >
                    <Text style={styles.buttonText}>Open Camera</Text>
                </TouchableOpacity>
            </View>
            {photoUri ? (
                <View style={styles.previewCard}>
                    <Text style={styles.previewTitle}>Captured Photo</Text>
                    <Image
                        source={{ uri: photoUri }}
                        style={styles.previewImage}
                        resizeMode="cover"
                    />
                    <TouchableOpacity
                        style={styles.secondaryButton}
                        onPress={openCamera}
                    >
                        <Text style={styles.buttonText}>
                            Take Another Photo
                        </Text>
                    </TouchableOpacity>
                </View>
            ) : (
                <View style={styles.placeholder}>
                    <Text style={styles.placeholderText}>
                        Your captured photo will appear here.

                    </Text>
                </View>
            )}
        </ScrollView>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#EEF2FF',
    },
    content: {
        paddingBottom: 30,
    },
    header: {
        backgroundColor: '#4338CA',
        padding: 25,
        paddingTop: 40,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
    },
    heading: {
        color: '#FFFFFF',
        fontSize: 25,
        fontWeight: 'bold',
    },
    subtitle: {
        color: '#E0E7FF',
        fontSize: 14,
        marginTop: 7,
    },
    card: {
        margin: 18,
        backgroundColor: '#FFFFFF',
        padding: 24,
        borderRadius: 18,
        alignItems: 'center',
        elevation: 3,
    },
    cameraIcon: {
        fontSize: 48,
        marginBottom: 12,
    },
    cardTitle: {
        color: '#312E81',
        fontSize: 22,
        fontWeight: 'bold',
    },
    description: {
        color: '#64748B',

        fontSize: 15,
        textAlign: 'center',
        lineHeight: 23,
        marginVertical: 14,
    },
    primaryButton: {
        backgroundColor: '#4338CA',
        padding: 15,
        width: '100%',
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 8,
    },
    secondaryButton: {
        backgroundColor: '#4338CA',
        padding: 14,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 15,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 15,
        fontWeight: 'bold',
    },
    previewCard: {
        marginHorizontal: 18,
        backgroundColor: '#FFFFFF',
        padding: 18,
        borderRadius: 16,
        elevation: 2,
    },
    previewTitle: {
        color: '#312E81',
        fontSize: 19,
        fontWeight: 'bold',
        marginBottom: 12,
    },
    previewImage: {
        width: '100%',
        height: 280,
        borderRadius: 12,
        backgroundColor: '#E2E8F0',
    },
    placeholder: {
        marginHorizontal: 18,
        padding: 24,
        borderRadius: 14,
        borderWidth: 1,
        borderStyle: 'dashed',
        borderColor: '#A5B4FC',

        alignItems: 'center',
    },
    placeholderText: {
        color: '#64748B',
        textAlign: 'center',
    },
    cameraContainer: {
        flex: 1,
        backgroundColor: '#000000',
    },
    camera: {
        flex: 1,
    },
    cameraControls: {
        backgroundColor: '#111827',
        padding: 25,
        alignItems: 'center',
    },
    captureButton: {
        width: 76,
        height: 76,
        borderRadius: 38,
        borderWidth: 5,
        borderColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 18,
    },
    captureInner: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#FFFFFF',
    },
    cancelButton: {
        paddingVertical: 10,
        paddingHorizontal: 25,
        backgroundColor: '#475569',
        borderRadius: 9,
    },
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    message: {
        color: '#334155',
        fontSize: 16,
    },
});


/*
============================================================
HOW TO RUN THIS FILE (9.js - Device Camera App)
============================================================
1. Create a blank Expo project (if not already created):
   npx create-expo-app@latest mad-exam --template blank
   cd mad-exam

2. Install required packages:
   npx expo install expo-camera

3. Setup:
   - Copy all code above into App.js

4. Start the app:
   npx expo start -c

5. Notes:
   - Run on a physical phone with Expo Go (or an emulator with camera enabled).
   - Grant Camera permission when prompted.
============================================================
*/
