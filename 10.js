//app.js
import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    FlatList,
    StyleSheet,
    Alert,
    ActivityIndicator,
    StatusBar,
    Keyboard,
} from 'react-native';
import * as SQLite from 'expo-sqlite';
export default function App() {
    const [db, setDb] = useState(null);
    const [courseName, setCourseName] = useState('');
    const [courseCode, setCourseCode] = useState('');
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    useEffect(() => {
        let active = true;
        const initializeDatabase = async () => {
            let database;
            try {
                database = await SQLite.openDatabaseAsync(
                    'student_courses.db'
                );
                await database.execAsync(`
CREATE TABLE IF NOT EXISTS courses (
id INTEGER PRIMARY KEY AUTOINCREMENT,
course_name TEXT NOT NULL,
course_code TEXT NOT NULL UNIQUE,
created_at TEXT DEFAULT CURRENT_TIMESTAMP
);
`);
                if (!active) {
                    await database.closeAsync();
                    return;

                }
                setDb(database);
                const rows = await database.getAllAsync(
                    'SELECT * FROM courses ORDER BY id DESC'
                );
                if (active) setCourses(rows);
            } catch (err) {
                if (active) {
                    setError('Unable to initialize the database.');
                }
            } finally {
                if (active) setLoading(false);
            }
        };
        initializeDatabase();
        return () => {
            active = false;
        };
    }, []);
    const loadCourses = async (database = db) => {
        if (!database) return;
        try {
            const rows = await database.getAllAsync(
                'SELECT * FROM courses ORDER BY id DESC'
            );
            setCourses(rows);
            setError('');
        } catch (err) {
            Alert.alert('Database Error', 'Unable to retrieve courses.');
        }
    };
    const addCourse = async () => {
        const name = courseName.trim();
        const code = courseCode.trim().toUpperCase();
        if (!name || !code) {
            Alert.alert(
                'Required Fields',
                'Please enter both the course name and course code.'
            );
            return;
        }

        if (!db) {
            Alert.alert('Database Error', 'The database is not ready yet.');
            return;
        }
        try {
            setSaving(true);
            await db.runAsync(
                'INSERT INTO courses (course_name, course_code) VALUES (?, ?)',
                name,
                code
            );
            setCourseName('');
            setCourseCode('');
            Keyboard.dismiss();
            await loadCourses(db);
            Alert.alert('Success', 'Course added to the database.');
        } catch (err) {
            if (String(err.message).toLowerCase().includes('unique')) {
                Alert.alert(
                    'Duplicate Course Code',
                    'This course code already exists. Please use another code.'
                );
            } else {
                Alert.alert('Error', 'Unable to save the course.');
            }
        } finally {
            setSaving(false);
        }
    };
    const deleteCourse = (id, name) => {
        Alert.alert(
            'Delete Course',
            `Are you sure you want to delete "${name}"?`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await db.runAsync(
                                'DELETE FROM courses WHERE id = ?',
                                id
                            );

                            await loadCourses(db);
                        } catch (err) {
                            Alert.alert('Error', 'Unable to delete the course.');
                        }
                    },
                },
            ]
        );
    };
    const renderCourse = ({ item, index }) => (
        <View style={styles.courseCard}>
            <View style={styles.courseNumber}>
                <Text style={styles.courseNumberText}>{index + 1}</Text>
            </View>
            <View style={styles.courseDetails}>
                <Text style={styles.courseName}>{item.course_name}</Text>
                <Text style={styles.courseCode}>
                    Course Code: {item.course_code}
                </Text>
                <Text style={styles.courseId}>
                    Database ID: {item.id}
                </Text>
            </View>
            <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => deleteCourse(item.id, item.course_name)}
            >
                <Text style={styles.deleteButtonText}>Delete</Text>
            </TouchableOpacity>
        </View>
    );
    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#0F766E" />
                <Text style={styles.loadingText}>
                    Initializing SQLite database...
                </Text>
            </View>
        );
    }
    if (error && !db) {
        return (
            <View style={styles.center}>
                <Text style={styles.errorText}>{error}</Text>
                <Text style={styles.helpText}>

                    Check the Expo environment and restart the application.
                </Text>
            </View>
        );
    }
    return (
        <View style={styles.container}>
            <StatusBar
                barStyle="light-content"
                backgroundColor="#115E59"
            />
            <View style={styles.header}>
                <Text style={styles.heading}>Student Course Manager</Text>
                <Text style={styles.subtitle}>
                    Database-Driven Mobile Application
                </Text>
                <View style={styles.databaseBadge}>
                    <Text style={styles.databaseBadgeText}>
                        SQLite Database Connected
                    </Text>
                </View>
            </View>
            <FlatList
                data={courses}
                keyExtractor={(item) => String(item.id)}
                renderItem={renderCourse}
                contentContainerStyle={styles.listContent}
                keyboardShouldPersistTaps="handled"
                ListHeaderComponent={
                    <View style={styles.formCard}>
                        <Text style={styles.sectionTitle}>Add New Course</Text>
                        <Text style={styles.label}>Course Name</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="e.g. Mobile Application Development"
                            placeholderTextColor="#94A3B8"
                            value={courseName}
                            onChangeText={setCourseName}
                            maxLength={100}
                        />
                        <Text style={styles.label}>Course Code</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="e.g. MAD101"
                            placeholderTextColor="#94A3B8"

                            value={courseCode}
                            onChangeText={setCourseCode}
                            autoCapitalize="characters"
                            maxLength={20}
                        />
                        <TouchableOpacity
                            style={[
                                styles.addButton,
                                saving && styles.disabledButton,
                            ]}
                            onPress={addCourse}
                            disabled={saving || !db}
                        >
                            <Text style={styles.addButtonText}>
                                {saving ? 'Saving...' : '+ Add Course'}
                            </Text>
                        </TouchableOpacity>
                        <View style={styles.statsCard}>
                            <Text style={styles.statsLabel}>
                                Total Saved Courses
                            </Text>
                            <Text style={styles.statsNumber}>
                                {courses.length}
                            </Text>
                        </View>
                        <Text style={styles.sectionTitle}>
                            Saved Courses
                        </Text>
                    </View>
                }
                ListEmptyComponent={
                    <View style={styles.emptyCard}>
                        <Text style={styles.emptyTitle}>No Courses Found</Text>
                        <Text style={styles.emptyText}>
                            Enter a course name and code above to add your first course.
                        </Text>
                    </View>
                }
                ListFooterComponent={
                    <TouchableOpacity
                        style={styles.refreshButton}
                        onPress={() => loadCourses()}
                    >
                        <Text style={styles.refreshButtonText}>
                            Refresh Course List
                        </Text>
                    </TouchableOpacity>
                }

            />
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F0FDFA',
    },
    header: {
        backgroundColor: '#115E59',
        paddingHorizontal: 22,
        paddingTop: 35,
        paddingBottom: 24,
        borderBottomLeftRadius: 24,
        borderBottomRightRadius: 24,
    },
    heading: {
        color: '#FFFFFF',
        fontSize: 24,
        fontWeight: 'bold',
    },
    subtitle: {
        color: '#CCFBF1',
        fontSize: 14,
        marginTop: 7,
    },
    databaseBadge: {
        alignSelf: 'flex-start',
        backgroundColor: '#134E4A',
        paddingVertical: 7,
        paddingHorizontal: 11,
        borderRadius: 20,
        marginTop: 15,
    },
    databaseBadgeText: {
        color: '#99F6E4',
        fontSize: 12,
        fontWeight: '600',
    },
    listContent: {
        paddingHorizontal: 16,
        paddingBottom: 30,
    },
    formCard: {
        backgroundColor: '#FFFFFF',
        marginTop: 18,
        marginBottom: 18,
        padding: 20,
        borderRadius: 16,

        elevation: 3,
    },
    sectionTitle: {
        color: '#134E4A',
        fontSize: 19,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    label: {
        color: '#334155',
        fontSize: 14,
        fontWeight: '600',
        marginBottom: 7,
    },
    input: {
        backgroundColor: '#F8FAFC',
        borderWidth: 1,
        borderColor: '#CBD5E1',
        borderRadius: 10,
        padding: 13,
        fontSize: 15,
        color: '#0F172A',
        marginBottom: 15,
    },
    addButton: {
        backgroundColor: '#0F766E',
        padding: 15,
        alignItems: 'center',
        borderRadius: 10,
        marginTop: 3,
    },
    disabledButton: {
        opacity: 0.6,
    },
    addButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    statsCard: {
        backgroundColor: '#CCFBF1',
        borderRadius: 12,
        padding: 16,
        marginTop: 20,
        marginBottom: 24,
    },
    statsLabel: {
        color: '#115E59',
        fontSize: 14,
    },
    statsNumber: {

        color: '#115E59',
        fontSize: 30,
        fontWeight: 'bold',
        marginTop: 5,
    },
    courseCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        padding: 14,
        borderRadius: 13,
        marginBottom: 12,
        elevation: 2,
    },
    courseNumber: {
        width: 38,
        height: 38,
        borderRadius: 19,
        backgroundColor: '#CCFBF1',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    courseNumberText: {
        color: '#115E59',
        fontWeight: 'bold',
        fontSize: 16,
    },
    courseDetails: {
        flex: 1,
        marginRight: 8,
    },
    courseName: {
        color: '#1E293B',
        fontSize: 15,
        fontWeight: 'bold',
    },
    courseCode: {
        color: '#0F766E',
        fontSize: 13,
        marginTop: 5,
    },
    courseId: {
        color: '#64748B',
        fontSize: 11,
        marginTop: 4,
    },
    deleteButton: {
        backgroundColor: '#FEE2E2',
        paddingVertical: 9,
        paddingHorizontal: 10,

        borderRadius: 8,
    },
    deleteButtonText: {
        color: '#B91C1C',
        fontSize: 12,
        fontWeight: 'bold',
    },
    emptyCard: {
        backgroundColor: '#FFFFFF',
        padding: 24,
        borderRadius: 14,
        alignItems: 'center',
    },
    emptyTitle: {
        color: '#334155',
        fontSize: 17,
        fontWeight: 'bold',
    },
    emptyText: {
        color: '#64748B',
        textAlign: 'center',
        marginTop: 8,
        lineHeight: 21,
    },
    refreshButton: {
        padding: 14,
        borderWidth: 1,
        borderColor: '#0F766E',
        borderRadius: 10,
        alignItems: 'center',
        marginTop: 6,
    },
    refreshButtonText: {
        color: '#0F766E',
        fontWeight: 'bold',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
        backgroundColor: '#F0FDFA',
    },
    loadingText: {
        color: '#334155',
        marginTop: 12,
    },
    errorText: {
        color: '#B91C1C',
        fontSize: 17,
        textAlign: 'center',

        fontWeight: 'bold',
    },
    helpText: {
        color: '#475569',
        textAlign: 'center',
        marginTop: 10,
    },
});


/*
============================================================
HOW TO RUN THIS FILE (10.js - SQLite Student Course Manager)
============================================================
1. Create a blank Expo project (if not already created):
   npx create-expo-app@latest mad-exam --template blank
   cd mad-exam

2. Install required packages:
   npx expo install expo-sqlite

3. Setup:
   - Copy all code above into App.js

4. Start the app:
   npx expo start -c

5. Notes:
   - Run on Android Emulator or physical device with Expo Go (expo-sqlite & Alert.alert work natively on mobile).
============================================================
*/
