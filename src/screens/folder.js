import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, Modal, Alert } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import { getFolder, addFolder, deleteFolder, setFolders } from '../store/dataSlice';
import { fetchFoldersApi, createFolderApi, deleteFolderApi } from '../services/apiEndpoints';

function FolderScreen() {
  const dispatch = useDispatch();
  const folders = useSelector(getFolder);
  const [newFolderName, setNewFolderName] = useState('');
  const [isLoading, setIsLoading] = useState(true); 

  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);
  const [folderDelete, setFolderDelete] = useState(null);

  useEffect(() => {
    const loadFolders = async () => {
        setIsLoading(true);
        try {
            const response = await fetchFoldersApi(); 
            dispatch(setFolders(response.data)); 
        } catch (error) {
            console.error("Failed to load folders:", error);
        } finally {
            setIsLoading(false);
        }
    };
    loadFolders();
  }, [dispatch]);
  
  const handleAddFolder = async () => { 
    if (newFolderName === '') return;

    const folderData = {
      name: newFolderName,
    };
    
    try {
        const response = await createFolderApi(folderData);
        dispatch(addFolder(response.data)); 
        setNewFolderName('');
    } catch (error) {
        console.error("Error creating folder:", error);
        Alert.alert("Save Failed", "Could not save folder to server.");
    }
  };

  const confirmDelete = (id) => {
    setFolderDelete(id);
    setIsDeleteModalVisible(true);
  };
  
  const handleDeleteFolder = async () => {
    setIsDeleteModalVisible(false);
    if (!folderDelete) return;
    
    try {
      await deleteFolderApi(folderDelete); 
      dispatch(deleteFolder(folderDelete)); 
    } catch (error) {
      console.error("Folder deletion failed:", error);
      Alert.alert("Error", "Could not delete folder from server.");
    } finally {
      setFolderDelete(null); 
    }
  };

  const DeleteConfirmationModal = () => (
    <Modal
        animationType="fade"
        transparent={true}
        visible={isDeleteModalVisible}
        onRequestClose={() => setIsDeleteModalVisible(false)} 
    >
        <View style={styles.centeredView}>
            <View style={styles.modalView}>
                <Text style={styles.modalTitle}>Delete Folder?</Text>
                <Text style={styles.modalText}>
                    Are you sure you want to delete this folder?
                </Text>
                <View style={styles.modalButtonContainer}>
                    <TouchableOpacity 
                        style={[styles.modalButton, styles.cancelButton]} 
                        onPress={() => setIsDeleteModalVisible(false)}
                    >
                        <Text style={styles.modalButtonText}>Cancel</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                        style={[styles.modalButton, styles.deleteButton]} 
                        onPress={handleDeleteFolder}
                    >
                        <Text style={styles.modalButtonText}>Delete</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    </Modal>
  );


  if (isLoading) {
    return (
        <View style={[styles.container, styles.centerContent]}>
            <Text style={styles.header}>Loading Folders...</Text>
        </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.textInput}
          placeholder="New Folder Name"
          value={newFolderName}
          onChangeText={setNewFolderName}
        />
        <TouchableOpacity style={styles.addButton} onPress={handleAddFolder}>
          <Text style={styles.buttonText}>Add</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.header}>Folders</Text>

      <FlatList
        data={folders}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.folderItem}>
            <Text style={styles.folderName}>{item.name}</Text>
            <TouchableOpacity onPress={() => confirmDelete(item.id)}> 
              <Text style={styles.deleteText}>❌</Text> 
            </TouchableOpacity>
          </View>
        )}
        ListEmptyComponent={() => !isLoading && <Text style={styles.emptyText}>No Folders yet.</Text>}
      />
      <DeleteConfirmationModal /> 
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#F7F7F7',
  },
  centerContent: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingBottom: 5,
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  textInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    marginRight: 10,
    backgroundColor: 'white',
    fontSize: 16,
  },
  addButton: {
    backgroundColor: '#1E90FF', 
    paddingHorizontal: 18,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  folderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderLeftWidth: 5,
    borderLeftColor: '#FFD700',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
    elevation: 2,
  },
  folderName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#444',
  },
  deleteText: {
    fontSize: 18,
    color: '#E74C3C',
    paddingLeft: 10,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    fontSize: 16,
    color: '#888',
  },
  // NEW Modal Styles
  centeredView: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: 'rgba(0, 0, 0, 0.4)' 
  },
  modalView: { 
    width: '80%', 
    backgroundColor: 'white', 
    borderRadius: 10, 
    padding: 25, 
    shadowColor: '#000', 
    shadowOpacity: 0.25, 
    shadowRadius: 4, 
    elevation: 5 
  },
  modalTitle: { 
    fontSize: 18, 
    fontWeight: 'bold', 
    marginBottom: 10, 
    textAlign: 'center' 
  },
  modalText: { 
    marginBottom: 20, 
    textAlign: 'center', 
    color: '#666' 
  },
  modalButtonContainer: { 
    flexDirection: 'row', 
    justifyContent: 'space-around' 
  },
  modalButton: { 
    padding: 10, 
    borderRadius: 5, 
    flex: 1, 
    marginHorizontal: 5, 
    alignItems: 'center' 
  },
  cancelButton: { 
    backgroundColor: '#95a5a6' 
  },
  deleteButton: { 
    backgroundColor: '#e74c3c' 
  },
  modalButtonText: { 
    color: 'white', 
    fontWeight: 'bold' 
  },
});

export default FolderScreen;