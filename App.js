import { useState} from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, TextInput, Image,Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import commonButton from './src/component/Button';

export default function App() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const emailHandler = (text) => {
    console.log('Email:', text);
    setEmail(text);
  };

  const passwordHandler = (text) => {
    console.log('Password:', text);
    setPassword(text);
  };
  return (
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
            <TouchableOpacity>
              <Text style={styles.registerBtnText}>Register</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.inputContainer}>
          <TextInput placeholder="Email Address" value={email} style={styles.emailInput} onChangeText={emailHandler}/>
          <TextInput placeholder="Password" value={password} style={styles.passwordInput} onChangeText={passwordHandler} />
          <TouchableOpacity  style={styles.forgotPasswordTextContainer} onPress={() => Alert.alert('Title:','Forgot Password')}>
            <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.Btn} onPress={() => Alert.alert('Title:','Welcome! You\'re logged in.')}>
            <Text style={styles.BtnText} >Login</Text>
          </TouchableOpacity>
          <Text style={styles.connectText}>or connect with</Text>
          <View style={styles.imgContainer}>
            <TouchableOpacity><Image source={require('./assets/Image1.png')} /></TouchableOpacity>
            <TouchableOpacity><Image source={require('./assets/Image2.png')} /></TouchableOpacity>
            <TouchableOpacity><Image source={require('./assets/Image3.png')} /></TouchableOpacity>
          </View>
        </View>
      </ScrollView>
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

