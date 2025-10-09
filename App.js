import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, TextInput, Image, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import RegisterScreen from './src/component/register';
import FlatListScreen from './src/component/flatlist';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function App() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [currentScreen, setCurrentScreen] = useState('Login');
    const [registerEmail, setRegisterEmail] = useState('');
    const [registerPassword, setRegisterPassword] = useState('')
    const [modalVisible, setModalVisible] = useState(false);
    const [modalMessage, setModalMessage] = useState('');

    const emailHandler = (registerEmail) => setEmail(registerEmail);
    const passwordHandler = (registerPassword) => setPassword(registerPassword);

    useEffect(() => {
    AsyncStorage.getItem('user').then((res) => {
        const data = JSON.parse(res)
        setEmail(data.email)
        setPassword(data.password)
    });
    }, []);
    
    useEffect(() => {
        AsyncStorage.getItem('register').then((res) => {
            const detail = JSON.parse(res);
            setRegisterEmail(detail.registerEmail)
            setRegisterPassword(detail.registerPassword)
        })
    }, [])
    
    const handleLogin = () => {
        if (email === registerEmail && password === registerPassword && email.length > 0 && password.length > 0) {
            setCurrentScreen("FlatList");
        } else {
            setModalMessage('Error! Something Went Wrong.');
            setModalVisible(true);
        }
        AsyncStorage.setItem('user', JSON.stringify({ email, password }));
        AsyncStorage.setItem('register', JSON.stringify({ registerEmail, registerPassword }));
    };

    const renderLoginView = () => (
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.pageContainer}>
                    <Text style={styles.loginTitle}>Login</Text>
                    <Text style={styles.loginText}>
                        By signing in you are agreeing our <Text style={styles.loginColorText}>Terms and privacy policy</Text>
                    </Text>
                    <View style={styles.btnContainer}>
                        <TouchableOpacity style={styles.loginBtn}>
                            <Text style={styles.loginBtnText}>Login</Text>
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => setCurrentScreen('register')}>
                            <Text style={styles.registerBtnText}>Register</Text>
                        </TouchableOpacity>
                    </View>
                </View>
                <View style={styles.inputContainer}>
                    <TextInput
                        placeholder="Email Address"
                        value={email}
                        style={styles.emailInput}
                        onChangeText={emailHandler}
                    />
                    <TextInput
                        placeholder="Password"
                        value={password}
                        style={styles.passwordInput}
                        onChangeText={passwordHandler}
                        secureTextEntry
                    />
                    <TouchableOpacity style={styles.forgotPasswordTextContainer} onPress={() => {
                        setModalMessage('Forgot Password');
                        setModalVisible(true);
                    }}>
                        <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.Btn} onPress={handleLogin}>
                        <Text style={styles.BtnText}>Login</Text>
                    </TouchableOpacity>
                    <Text style={styles.connectText}>or connect with</Text>
                    <View style={styles.imgContainer}>
                        <TouchableOpacity><Image source={require('./assets/Image1.png')} /></TouchableOpacity>
                        <TouchableOpacity><Image source={require('./assets/Image2.png')} /></TouchableOpacity>
                        <TouchableOpacity><Image source={require('./assets/Image3.png')} /></TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
            <Modal visible={modalVisible} transparent animationType="slide">
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#00000088' }}>
                    <View style={{ backgroundColor: '#fff', padding: 20, borderRadius: 10 }}>
                        <Text>{modalMessage}</Text>
                        <TouchableOpacity onPress={() => setModalVisible(false)}>
                            <Text style={{ color: '#3777F0', marginTop: 10 }}>OK</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );

    const renderRegisterView = () => (
    <RegisterScreen
        onPress={() => setCurrentScreen('Login')}
        setRegisterEmail={setRegisterEmail}
        setRegisterPassword={setRegisterPassword}
    />
);

    return (
        <SafeAreaView style={{ flex: 1 }}>
            {currentScreen === "Login" && renderLoginView()}
            {currentScreen === "register" && renderRegisterView()}
            {currentScreen === "FlatList" && <FlatListScreen/>}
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
    loginTitle: {
        fontSize: 40,
        fontWeight: '700',
        marginTop: 60,
        marginBottom: 50,
    },
    loginText: {
        width: '60%',
        textAlign: 'center',
        fontSize: 16,
        lineHeight: 25,
        color: '#4c4c4c',
        marginBottom: 25,
    },
    loginColorText: {
        color: '#3777F0',
    },
    btnContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        width: '100%',
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    loginBtn: {
        borderBottomColor: '#000',
        borderBottomWidth: 2,
        paddingBottom: 5,
        marginRight: 25,
    },
    loginBtnText: {
        color: '#3777F0',
        fontSize: 16,
    },
    registerBtnText: {
        opacity: 0.4,
        fontSize: 16,
    },
    inputContainer: {
        alignItems: 'center',
        marginTop: 40,
    },
    emailInput: {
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
    passwordInput: {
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
    forgotPasswordTextContainer: {
        alignSelf: 'flex-end',
        paddingRight: 20,
    },
    forgotPasswordText: {
        color: '#3777F0',
        fontSize: 16,
    },
    Btn: {
        backgroundColor: '#3777F0',
        width: '80%',
        height: 50,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 30,
    },
    BtnText: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '600',
    },
    connectText: {
        marginTop: 20,
        fontSize: 16,
        color: '#4c4c4c',
    },
    imgContainer: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '40%',
        marginTop: 30,
    }
});
