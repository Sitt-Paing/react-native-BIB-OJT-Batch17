import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, TextInput, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RegisterScreen({ onPress, setRegisterEmail, setRegisterPassword }) {
    const [Name, setName] = useState('');
    const [localRegisterEmail, setLocalRegisterEmail] = useState('');
    const [localRegisterPassword, setLocalRegisterPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [modalVisible, setModalVisible] = useState(false);
    const [modalMessage, setModalMessage] = useState('');

    const registerSuccess = () => {
        if (
            Name.length > 0 &&
            localRegisterEmail.length > 0 &&
            localRegisterPassword.length > 0 &&
            confirmPassword === localRegisterPassword
        ) {
            setRegisterEmail(localRegisterEmail);
            setRegisterPassword(localRegisterPassword);
            setModalMessage('Register Successful!');
            setModalVisible(true);
        } else {
            setModalMessage('Please Check Again!');
            setModalVisible(true);
        }
        
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.pageContainer}>
                    <Text style={styles.registerTitle}>Register</Text>
                </View>
                <View style={styles.btnContainer}>
                    <TouchableOpacity style={styles.loginBtn} onPress={onPress}>
                        <Text style={styles.loginBtnText}>Login</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.registerBtn} onPress={registerSuccess}>
                        <Text style={styles.registerBtnText}>Register</Text>
                    </TouchableOpacity>
                </View>
                <View style={styles.inputContainer}>
                    <TextInput placeholder="Name" value={Name} style={styles.nameInput} onChangeText={setName} />
                    <TextInput placeholder="Email Address" value={localRegisterEmail} style={styles.registerEmailInput} onChangeText={setLocalRegisterEmail} />
                    <TextInput placeholder="Password" value={localRegisterPassword} style={styles.registerPasswordInput} onChangeText={setLocalRegisterPassword} secureTextEntry/>
                    <TextInput placeholder="Confirm Password" value={confirmPassword} style={styles.confimrPasswordInput} onChangeText={setConfirmPassword} secureTextEntry/>
                </View>
                <TouchableOpacity style={styles.Btn} onPress={registerSuccess}>
                    <Text style={styles.BtnText}>Register</Text>
                </TouchableOpacity>
            </ScrollView>
            <Modal visible={modalVisible} transparent animationType="slide">
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#00000088' }}>
                    <View style={{ backgroundColor: '#fff', padding: 20, borderRadius: 10 }}>
                        <Text>{modalMessage}</Text>
                        <TouchableOpacity onPress={() => {
                            setModalVisible(false);
                            if (modalMessage === 'Register Successful!') {
                                onPress();
                            }
                        }}>
                            <Text style={{ color: '#3777F0', marginTop: 10 }}>OK</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    pageContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 10,
    },
    registerTitle: {
        fontSize: 40,
        fontWeight: '700',
        marginTop: 60,
        marginBottom: 50,
    },
    registerBtnText: {
        color: '#3777F0',
    },
    btnContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        width: '100%',
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    registerBtn: {
        borderBottomColor: '#000',
        borderBottomWidth: 2,
        paddingBottom: 5,
        marginRight: 25,
    },

    loginBtn: {
        paddingBottom: 5,
        marginRight: 25,
    },

    loginBtnText: {
        opacity: 0.4,
        fontSize: 15,
    },

    registerBtnText: {
        color: '#3777F0',
        fontSize: 15,
    },
    inputContainer: {
        alignItems: 'center',
        marginTop: 40,
    },
    registerEmailInput: {
        backgroundColor: '#F6F6F6',
        width: '90%',
        paddingHorizontal: 15,
        fontSize: 16,
        borderRadius: 10,
        marginBottom: 15,
        borderColor: '#E8E8E8',
        borderWidth: 1,
        height: 50,
    },
    nameInput: {
        backgroundColor: '#F6F6F6',
        width: '90%',
        paddingHorizontal: 15,
        fontSize: 16,
        borderRadius: 10,
        marginBottom: 15,
        borderColor: '#E8E8E8',
        borderWidth: 1,
        height: 50,
    },
    registerPasswordInput: {
        backgroundColor: '#F6F6F6',
        width: '90%',
        paddingHorizontal: 15,
        fontSize: 16,
        borderRadius: 10,
        marginBottom: 15,
        borderColor: '#E8E8E8',
        borderWidth: 1,
        height: 50,
    },
    confimrPasswordInput: {
        backgroundColor: '#F6F6F6',
        width: '90%',
        paddingHorizontal: 15,
        fontSize: 16,
        borderRadius: 10,
        marginBottom: 15,
        borderColor: '#E8E8E8',
        borderWidth: 1,
        height: 50,
    },
    Btn: {
        backgroundColor: '#3777F0',
        width: '80%',
        height: 50,
        borderRadius: 10,
        justifyContent: 'center',
        alignSelf: 'center',
        alignItems: 'center',
        marginTop: 30,
    },
    BtnText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '600',
    },
});