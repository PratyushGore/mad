//NoticeScreen.js
import React, { useState, useEffect } from 'react';
import {
    StyleSheet,
    Text,
    View,
    ScrollView,
    ActivityIndicator,
} from 'react-native';
export default function NoticeScreen() {
    const [notices, setNotices] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);
    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
            .then((response) => {
                if (!response.ok) {
                    throw new Error('Failed to fetch notices');
                }
                return response.json();
            })
            .then((data) => {
                setNotices(data);
                setIsLoading(false);
            })
            .catch((error) => {
                console.log('Network Error:', error);
                setHasError(true);
                setIsLoading(false);
            });
    }, []);
    return (
        <View style={styles.container}>
            <Text style={styles.heading}>PCU Notice Board</Text>
            {isLoading ? (
                <View style={styles.centered}>
                    <ActivityIndicator size="large" color="#3498db" />
                    <Text style={styles.statusText}>
                        Fetching latest campus notices...
                    </Text>
                </View>
            ) : hasError ? (
                <View style={styles.centered}>
                    <Text style={styles.statusText}>
                        Unable to load notices. Please check your internet.
                    </Text>
                </View>
            ) : (

                <ScrollView showsVerticalScrollIndicator={false}>
                    {notices.map((notice) => (
                        <View key={notice.id} style={styles.card}>
                            <Text style={styles.noticeTitle} numberOfLines={1}>
                                {notice.title}
                            </Text>
                            <View style={styles.divider} />
                            <Text style={styles.noticeBody}>{notice.body}</Text>
                        </View>
                    ))}
                </ScrollView>
            )}
        </View>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f4f4f9',
        padding: 16,
    },
    heading: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#2c3e50',
        marginBottom: 18,
        marginTop: 8,
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    statusText: {
        marginTop: 10,
        color: '#7f8c8d',
        fontSize: 16,
        textAlign: 'center',
    },
    card: {
        backgroundColor: '#fff',
        padding: 18,
        borderRadius: 12,
        marginBottom: 14,
        elevation: 2,
        borderLeftWidth: 4,
        borderLeftColor: '#e74c3c',
    },
    noticeTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#333',

        textTransform: 'capitalize',
    },
    divider: {
        height: 1,
        backgroundColor: '#ecf0f1',
        marginVertical: 10,
    },
    noticeBody: {
        fontSize: 15,
        color: '#555',
        lineHeight: 21,
    },
});

//App.js
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import ProfileScreen from './screens/ProfileScreen';
import CourseScreen from './screens/CourseScreen';
import NoticeScreen from './screens/NoticeScreen';
const Tab = createBottomTabNavigator();
export default function App() {
    return (
        <NavigationContainer>
            <Tab.Navigator
                screenOptions={({ route }) => ({
                    tabBarIcon: ({ focused, color, size }) => {
                        let iconName;
                        if (route.name === 'Profile') {
                            iconName = focused ? 'person' : 'person-outline';
                        } else if (route.name === 'Attendance') {
                            iconName = focused ? 'book' : 'book-outline';
                        } else {
                            iconName = focused
                                ? 'notifications'
                                : 'notifications-outline';
                        }
                        return (
                            <Ionicons
                                name={iconName}
                                size={size}
                                color={color}
                            />

                        );
                    },
                    tabBarActiveTintColor: '#3498db',
                    tabBarInactiveTintColor: 'gray',
                    headerTitleAlign: 'center',
                })}
            >
                <Tab.Screen
                    name="Profile"
                    component={ProfileScreen}
                    options={{ title: 'Student ID' }}
                />
                <Tab.Screen
                    name="Attendance"
                    component={CourseScreen}
                    options={{ title: 'Attendance' }}
                />
                <Tab.Screen
                    name="Notices"
                    component={NoticeScreen}
                    options={{ title: 'Notice Board' }}
                />
            </Tab.Navigator>
        </NavigationContainer>
    );
}