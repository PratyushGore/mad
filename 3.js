//app.js
import React, { useState } from 'react';
import {
    StyleSheet,
    Text,
    View,
    SafeAreaView,
    TouchableOpacity,
    TextInput,
    ScrollView,
} from 'react-native';
const CourseCard = ({ courseName, courseCode, initialAttendance }) => {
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
export default function App() {
    const [inputName, setInputName] = useState('');
    const [inputCode, setInputCode] = useState('');
    const [courses, setCourses] = useState([
        {
            id: 1,
            name: 'Data Science & Python',
            code: 'CS-401',
            attendance: 12,
        },
        {
            id: 2,
            name: 'Agentic AI Frameworks',

            code: 'CS-502',
            attendance: 8,
        },
    ]);
    const handleAddCourse = () => {
        if (inputName.trim() === '' || inputCode.trim() === '') {
            return;
        }
        const newCourse = {
            id: Date.now(),
            name: inputName.trim(),
            code: inputCode.trim().toUpperCase(),
            attendance: 0,
        };
        setCourses([...courses, newCourse]);
        setInputName('');
        setInputCode('');
    };
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Student Portal</Text>
                <Text style={styles.headerSubtitle}>Course Registration</Text>
            </View>
            <View style={styles.inputSection}>
                <TextInput
                    style={styles.input}
                    placeholder="Enter Course Name"
                    value={inputName}
                    onChangeText={setInputName}
                />
                <TextInput
                    style={styles.input}
                    placeholder="Enter Course Code"
                    value={inputCode}
                    onChangeText={setInputCode}
                    autoCapitalize="characters"
                />
                <TouchableOpacity
                    style={styles.addButton}
                    onPress={handleAddCourse}
                >
                    <Text style={styles.addButtonText}>+ Add Course</Text>
                </TouchableOpacity>
            </View>

            <ScrollView
                style={styles.scrollArea}
                showsVerticalScrollIndicator={false}
            >
                {courses.map((course) => (
                    <CourseCard
                        key={course.id}
                        courseName={course.name}
                        courseCode={course.code}
                        initialAttendance={course.attendance}
                    />
                ))}
            </ScrollView>
        </SafeAreaView>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f4f4f9',
        padding: 20,
    },
    header: {
        marginBottom: 20,
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#2c3e50',
    },
    headerSubtitle: {
        fontSize: 16,
        color: '#7f8c8d',
        marginTop: 4,
    },
    inputSection: {
        backgroundColor: '#ffffff',
        padding: 15,
        borderRadius: 12,
        marginBottom: 20,
        elevation: 2,
    },
    input: {
        borderWidth: 1,
        borderColor: '#bdc3c7',
        borderRadius: 8,
        padding: 12,
        marginBottom: 10,
        fontSize: 16,
        backgroundColor: '#f9fbfd',
    },

    addButton: {
        backgroundColor: '#27ae60',
        padding: 15,
        borderRadius: 8,
        alignItems: 'center',
    },
    addButtonText: {
        color: '#ffffff',
        fontWeight: 'bold',
        fontSize: 16,
    },
    scrollArea: {
        flex: 1,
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


/*
============================================================
HOW TO RUN THIS FILE (3.js - Student Portal / Course Registration)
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
============================================================
*/
