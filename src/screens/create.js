import React, { useState } from 'react';
import { View, Text, Modal, TextInput, TouchableOpacity, StyleSheet,FlatList } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addNote,getFolder } from '../store/dataSlice';
import { createNoteApi } from '../services/apiEndpoints';

function CreateScreen({ isVisible, onClose }) {
  const dispatch = useDispatch();
  const folders = useSelector(getFolder);
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');

  const [selectedFolderId, setSelectedFolderId] = useState(null); 
  const [isFolderPickerVisible, setIsFolderPickerVisible] = useState(false);

  const handleClose = () => {
    onClose();
    setTitle('');
    setSelectedFolderId(null);
    setMessage('');
  };

  const handleSaveNote = async () => {
    if (title === '' || message === '') return;

    const newNote = {
      title: title,
      message: message,
      folderId: selectedFolderId,
    };

    try {
      const response = await createNoteApi(newNote);
      dispatch(addNote(response.data));
      handleClose();
    } catch (error) {
      console.error("Error creating note:", error);
    }
  };

  const selectedFolderName = folders.find(f => f.id === selectedFolderId)?.name || 'None (Default)';

const FolderPickerModal = () => (
    <Modal
        animationType="slide"
        transparent={true}
        visible={isFolderPickerVisible}
        onRequestClose={() => setIsFolderPickerVisible(false)}
    >
        <View style={styles.pickerCenteredView}>
            <View style={styles.pickerModalView}>
                <Text style={styles.pickerTitle}>Select Folder</Text>
                <FlatList
                    data={[{ id: null, name: 'None (Default)' }, ...folders]} 
                    keyExtractor={(item) => item.id ? item.id.toString() : 'null'}
                    renderItem={({ item }) => (
                        <TouchableOpacity
                            style={[styles.pickerItem, item.id === selectedFolderId && styles.selectedPickerItem]}
                            onPress={() => {
                                setSelectedFolderId(item.id);
                                setIsFolderPickerVisible(false);
                            }}
                        >
                            <Text style={styles.pickerText}>{item.name}</Text>
                        </TouchableOpacity>
                    )}
                />
                <TouchableOpacity style={styles.closePickerButton} onPress={() => setIsFolderPickerVisible(false)}>
                    <Text style={styles.buttonText}>Close</Text>
                </TouchableOpacity>
            </View>
        </View>
    </Modal>
  );

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={isVisible}
      onRequestClose={handleClose}
    >
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Text style={styles.modalTitle}>Create New Note</Text>

          <TextInput
            style={styles.input}
            placeholder="Note Title"
            value={title}
            onChangeText={setTitle}
          />

          <TextInput
            style={[styles.input, styles.messageInput]}
            placeholder="Write your message here..."
            value={message}
            onChangeText={setMessage}
          />

          <TouchableOpacity style={styles.folderSelectButton} onPress={() => setIsFolderPickerVisible(true)}>
              <Text style={styles.folderSelectLabel}>Folder:</Text>
              <Text style={styles.folderSelectText}>{selectedFolderName}</Text>
          </TouchableOpacity>

          <View style={styles.buttonContainer}>
            <TouchableOpacity style={[styles.modalButton, styles.closeButton]} onPress={handleClose}>
              <Text style={styles.buttonText}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.modalButton, styles.saveButton]} onPress={handleSaveNote}>
              <Text style={styles.buttonText}>Save Note</Text>
            </TouchableOpacity>
          </View>
        </View>
        <FolderPickerModal />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)'
  },
  modalView: {
    width: '90%',
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
    textAlign: 'center'
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  messageInput: {
    height: 180
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginTop: 10
  },
  modalButton: {
    flex: 1,
    borderRadius: 8,
    padding: 12,
    marginHorizontal: 5,
    justifyContent: 'center',
    alignItems: 'center'
  },
  closeButton: {
    backgroundColor: '#95a5a6'
  },
  saveButton: {
    backgroundColor: '#2ecc71'
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16
  },
  folderSelectButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    marginBottom: 15,
    backgroundColor: '#f0f0f0',
  },
  folderSelectLabel: {
    fontWeight: 'bold',
    marginRight: 10,
    color: '#333',
    fontSize: 16,
  },
  folderSelectText: {
    color: '#1E90FF',
    fontSize: 16,
  },

  pickerCenteredView: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.4)'
  },
  pickerModalView: {
    width: '100%',
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '60%'
  },
  pickerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 10
  },
  pickerItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee'
  },
  selectedPickerItem: {
    backgroundColor: '#e0f7fa'
  },
  pickerText: {
    fontSize: 16
  },
  closePickerButton: {
    backgroundColor: '#95a5a6',
    padding: 12,
    borderRadius: 8,
    marginTop: 15,
    alignItems: 'center'
  },
});

export default CreateScreen;