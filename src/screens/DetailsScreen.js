import { View, Text, StyleSheet, TouchableOpacity, TextInput, Modal } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MyDropdown from '../component/dropdown';
import MyCheckbox from '../component/checkbox';
import { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function DetailsScreen({ navigation, route }) {
  const [task, setTask] = useState(route.params?.task?.task || '');
  const [category, setCategory] = useState(route.params?.task?.category || '');
  const [level, setLevel] = useState(route.params?.task?.level || '');
  const [modalVisible, setModalVisible] = useState(false);
  const [modalType, setModalType] = useState(''); // 'error' or 'confirm'
  const [modalMessage, setModalMessage] = useState('');

  const handleSave = () => {
    if (task.length > 0) {
      AsyncStorage.getItem('tasks').then((res) => {
        const existing = res ? JSON.parse(res) : [];
        existing.push({ task, category, level, checked: false });
        AsyncStorage.setItem('tasks', JSON.stringify(existing)).then(() => navigation.goBack());
      });
    } else {
      setModalType('error');
      setModalMessage('Error! You must enter a task.');
      setModalVisible(true);
    }
  };

  const handleDelete = () => {
    setModalType('confirm');
    setModalMessage('Are you sure you want to delete this task?');
    setModalVisible(true);
  };

  const confirmDelete = () => {
    AsyncStorage.getItem('tasks')
      .then((res) => {
        const existing = res ? JSON.parse(res) : [];
        const filtered = existing.filter((t) => t.task !== task);
        return AsyncStorage.setItem('tasks', JSON.stringify(filtered));
      })
      .then(() => {
        setModalVisible(false);
        navigation.goBack();
      });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.listContainer}>
        <Text style={styles.heading}>To Do List</Text>
        <View style={styles.formContainer}>
          <Text style={styles.title}>Title</Text>
          <TextInput
            placeholder="Enter Task"
            style={styles.taskInput}
            value={task}
            onChangeText={setTask}
          />
          <MyDropdown value={category} onChange={setCategory} />
          <MyCheckbox value={level} onChange={setLevel} />

          <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginVertical: 20 }}>
            {route.params && route.params.task ? (
              <TouchableOpacity style={styles.deleteBtn} onPress={handleDelete}>
                <Text style={styles.saveText}>Delete</Text>
              </TouchableOpacity>
            ) : null}

            <TouchableOpacity style={styles.saveBtn} onPress={handleSave}>
              <Text style={styles.saveText}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <View style={styles.backBtnContainer}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.navigate('Home')}>
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
      </View>

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalText}>{modalMessage}</Text>

            {modalType === 'error' && (
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={styles.modalBtn}>OK</Text>
              </TouchableOpacity>
            )}

            {modalType === 'confirm' && (
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }}>
                <TouchableOpacity onPress={() => setModalVisible(false)}>
                  <Text style={[styles.modalBtn, { color: '#888' }]}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={confirmDelete}>
                  <Text style={[styles.modalBtn, { color: '#dd0303' }]}>Confirm</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 30,
    backgroundColor: '#BADFDB',
  },
  listContainer: {
    flex: 0.8,
    alignItems: 'center',
  },
  heading: {
    color: '#ffffff',
    fontSize: 25,
    fontWeight: '700',
  },
  formContainer: {
    backgroundColor: '#fff',
    width: '100%',
    marginTop: 20,
    borderRadius: 15,
    padding: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
  },
  taskInput: {
    borderColor: 'gray',
    borderWidth: 0.5,
    borderRadius: 10,
    paddingLeft: 10,
  },
  saveBtn: {
    backgroundColor: '#4FB7B3',
    width: '35%',
    paddingVertical: 15,
    borderRadius: 20,
    alignItems: 'center',
  },
  saveText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  deleteBtn: {
    backgroundColor: '#dd0303',
    width: '35%',
    paddingVertical: 15,
    borderRadius: 20,
    alignItems: 'center',
  },
  backBtnContainer: {
    flex: 0.2,
  },
  backBtn: {
    backgroundColor: '#4FB7B3',
    width: '60%',
    paddingVertical: 15,
    borderRadius: 20,
    alignSelf: 'center',
    alignItems: 'center',
  },
  backText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#00000088',
  },
  modalBox: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    width: 250,
    alignItems: 'center',
  },
  modalText: {
    fontSize: 16,
    textAlign: 'center',
  },
  modalBtn: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 10,
  },
});
