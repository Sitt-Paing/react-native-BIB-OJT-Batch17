import React, { useContext } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthContext } from '../context/AuthContext'; 
import { logoutUser } from '../service/authService';

export default function ProfileScreen() {
    const { signOut } = useContext(AuthContext); 

    const handleLogout = async () => {
        try {
            await logoutUser(); 
            signOut(); 
        } catch (error) {
            console.error("Logout failed:", error);
            signOut(); 
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Text style={styles.header}>User Profile</Text>
                
                <View style={styles.infoCard}>
                    <Text style={styles.infoText}>Welcome back, User!</Text>
                    <Text style={styles.detailText}>This is a placeholder for user data and settings.</Text>
                </View>

                <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
                    <Text style={styles.logoutBtnText}>Logout</Text>
                </TouchableOpacity>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Account Settings</Text>
                    <TouchableOpacity style={styles.settingItem}>
                        <Text style={styles.settingText}>Edit Profile</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.settingItem}>
                        <Text style={styles.settingText}>Change Password</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Support</Text>
                    <TouchableOpacity style={styles.settingItem}>
                        <Text style={styles.settingText}>Contact Support</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.settingItem}>
                        <Text style={styles.settingText}>Privacy Policy</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F7F7F7',
    },
    scrollContent: {
        padding: 20,
    },
    header: {
        fontSize: 30,
        fontWeight: 'bold',
        marginBottom: 30,
        color: '#333',
        textAlign: 'center',
    },
    infoCard: {
        backgroundColor: '#FFF',
        padding: 20,
        borderRadius: 12,
        marginBottom: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    infoText: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 5,
        color: '#3777F0',
    },
    detailText: {
        fontSize: 16,
        color: '#555',
    },
    logoutBtn: {
        backgroundColor: '#FF4757',
        padding: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginBottom: 40,
        shadowColor: '#FF4757',
        shadowOpacity: 0.4,
        shadowRadius: 5,
        elevation: 5,
    },
    logoutBtnText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '700',
    },
    section: {
        marginBottom: 20,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#333',
        marginBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#EEE',
        paddingBottom: 5,
    },
    settingItem: {
        backgroundColor: '#FFF',
        paddingVertical: 15,
        paddingHorizontal: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#F0F0F0',
    },
    settingText: {
        fontSize: 16,
        color: '#444',
    }
});
