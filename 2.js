//AttendanceScreen.js
import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    SafeAreaView,
    TouchableOpacity,
} from 'react-native';
const CourseCard = ({
    courseName,
    courseCode,
    initialAttendance,
}) => {
    const [attendance, setAttendance] = useState(initialAttendance);
    return (
        <View style={styles.card}>
            <View style={styles.cardHeader}>
                <Text style={styles.courseTitle}>{courseName}</Text>
                <Text style={styles.courseCode}>{courseCode}</Text>
            </View>
            <Text style={styles.attendanceText}>
                Classes Attended: {attendance}
            </Text>
            <TouchableOpacity
                style={styles.button}
                onPress={() => setAttendance(attendance + 1)}
            >
                <Text style={styles.buttonText}>Mark Present</Text>
            </TouchableOpacity>
        </View>
    );
};
export default function AttendanceScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <CourseCard
                courseName="Data Science & Python"
                courseCode="CS-401"
                initialAttendance={14}
            />

            <CourseCard
                courseName="Agentic AI Frameworks"
                courseCode="CS-502"
                initialAttendance={10}
            />
        </SafeAreaView>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f4f4f9',
        padding: 20,
        justifyContent: 'center',
    },
    card: {
        backgroundColor: '#ffffff',
        padding: 20,
        borderRadius: 12,
        marginBottom: 15,
        elevation: 3,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    courseTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2c3e50',
        flex: 1,
        marginRight: 8,
    },
    courseCode: {
        fontSize: 14,
        color: '#7f8c8d',
        backgroundColor: '#ecf0f1',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 6,
        overflow: 'hidden',
    },
    attendanceText: {
        fontSize: 16,
        color: '#34495e',
        marginBottom: 15,
    },

    button: {
        backgroundColor: '#3498db',
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
    },
    buttonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

//ProfileScreen.js
import React from 'react';
import {
    StyleSheet,
    Text,
    View,
    Image,
    SafeAreaView,
} from 'react-native';
export default function ProfileScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.card}>
                <Image
                    source={{
                        uri: 'https://reactnative.dev/img/tiny_logo.png',
                    }}
                    style={styles.profileImage}
                />
                <Text style={styles.name}>Engineering Student</Text>
                <Text style={styles.idNumber}>ID: 2026-CS-401</Text>
                <View style={styles.divider} />
                <Text style={styles.details}>
                    Major: Computer Science
                </Text>
                <Text style={styles.details}>
                    University Portal Access: Granted
                </Text>

            </View>
        </SafeAreaView>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f4f4f9',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    card: {
        backgroundColor: '#ffffff',
        borderRadius: 15,
        padding: 30,
        alignItems: 'center',
        width: '100%',
        elevation: 5,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 5,
    },
    profileImage: {
        width: 120,
        height: 120,
        borderRadius: 60,
        marginBottom: 20,
        borderWidth: 2,
        borderColor: '#3498db',
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#2c3e50',
        marginBottom: 5,
        textAlign: 'center',
    },
    idNumber: {
        fontSize: 16,
        color: '#7f8c8d',
        marginBottom: 15,
    },
    divider: {
        width: '100%',
        height: 1,
        backgroundColor: '#ecf0f1',
        marginVertical: 15,
    },

    details: {
        fontSize: 15,
        color: '#34495e',
        marginVertical: 4,
        textAlign: 'center',
    },
});

//App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import ProfileScreen from './screens/ProfileScreen';
import AttendanceScreen from './screens/AttendanceScreen';
const Tab = createBottomTabNavigator();
export default function App() {
    return (
        <NavigationContainer>
            <Tab.Navigator
                screenOptions={{
                    tabBarActiveTintColor: '#3498db',
                    tabBarInactiveTintColor: 'gray',
                    headerTitleAlign: 'center',
                }}
            >
                <Tab.Screen
                    name="Profile"
                    component={ProfileScreen}
                    options={{ title: 'Student Profile' }}
                />
                <Tab.Screen
                    name="Attendance"
                    component={AttendanceScreen}
                    options={{ title: 'Track Attendance' }}
                />
            </Tab.Navigator>
        </NavigationContainer>
    );
}


/*
============================================================
HOW TO RUN THIS FILE (2.js - Bottom Tab Navigation)
============================================================
1. Create a blank Expo project (if not already created):
   npx create-expo-app@latest mad-exam --template blank
   cd mad-exam

2. Install required packages:
   npx expo install @react-navigation/native @react-navigation/bottom-tabs react-native-screens react-native-safe-area-context

3. Setup (IMPORTANT - split this file into 3 files):
   mkdir screens
   - screens/AttendanceScreen.js  <- paste lines 1-104 (//AttendanceScreen.js)
   - screens/ProfileScreen.js     <- paste lines 106-191 (//ProfileScreen.js)
   - App.js                       <- paste lines 193-223 (//App.js)

4. Start the app:
   npx expo start -c

5. Notes:
   - Press 'a' for Android Emulator or scan the QR code with Expo Go.
   - Do not paste all 3 sections into a single App.js (causes duplicate imports/exports).
============================================================
*/
