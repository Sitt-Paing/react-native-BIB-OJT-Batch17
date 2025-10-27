import {View, Text, TouchableOpacity, StyleSheet, FlatList} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useSelector, useDispatch } from 'react-redux';
import { getNote, setNotes } from '../store/dataSlice'; 
import CreateScreen from './create';
import { fetchNotesApi, DeleteNoteApi } from '../services/apiEndpoints';

export default function HomeScreen() {
  const navigation = useNavigation();
  const dispatch = useDispatch(); 
  const notes = useSelector(getNote);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const [search, setSearch] = useState(''); 

  useEffect(() => {
    const loadNotes = async () => {
        setIsLoading(true);
        try {
            const response = await fetchNotesApi(); 
            dispatch(setNotes(response.data)); 
        } catch (error) {
            console.error("Failed to load notes:", error);
        } finally {
            setIsLoading(false); 
        }
    };
    
    loadNotes();
  }, [dispatch]);

  const searchNotes = notes.filter(note =>
    note.title.toLowerCase().includes(search.toLowerCase())
  );

  const handleOpenModal = () => {
    setIsModalVisible(true);
  }

  const handleCloseModal = () => {
    setIsModalVisible(false);
  }

  const AddNoteBtn = () => { 
    return (
      <TouchableOpacity style={styles.button} onPress={handleOpenModal} activeOpacity={0.7}>
        <Text style={styles.buttonText}>+</Text>
      </TouchableOpacity>
    );
  }
  
  if (isLoading) {
    return (
      <SafeAreaView style={[styles.container, styles.centerContent]}>
        <Text style={styles.header}>Loading Notes...</Text>
      </SafeAreaView>
    );
  }

  if (notes.length === 0) {
    return (
      <SafeAreaView style={[styles.container, styles.centerContent]}>
        <Text style={styles.header}>No Notes Yet!</Text>
        <AddNoteBtn />
        <CreateScreen isVisible={isModalVisible} onClose={handleCloseModal} />
      </SafeAreaView>
    );
  } 
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.noteContainer}>
        <TextInput
            style={styles.searchInput}
            placeholder="Search notes by title..."
            value={search}
            onChangeText={setSearch}
        />
        <Text style={styles.header}>My Notes</Text>
        
        <FlatList
          data={notes}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.noteItem}
              onPress={() => console.log('Edit note:', item.id)}
              activeOpacity={0.7}>
              <Text style={styles.noteTitle}>{item.title}</Text>
              <Text style={styles.noteDate}>
                {new Date(item.createdDate).toLocaleDateString()}
              </Text>
            </TouchableOpacity>
          )}
          ListEmptyComponent={() => (
            <Text style={styles.emptyText}>No notes found matching "{search}"</Text>
          )}
        />
        <AddNoteBtn />
        <CreateScreen isVisible={isModalVisible} onClose={handleCloseModal} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  noteContainer: {
    flex: 1,
    paddingHorizontal: 15
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 15,
    textAlign: 'center'
  },
  searchInput: {
    height: 40,
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 15,
    borderRadius: 20,
    marginBottom: 15,
    backgroundColor: 'white',
    fontSize: 16,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: '#888',
  },

  noteItem: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: '#007BFF',
  },
  noteTitle: {
    fontSize: 16,
    fontWeight: 'bold'
  },
  noteDate: {
    fontSize: 12,
    color: '#888'
  },
  button: {
    backgroundColor: '#007BFF',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute', 
    bottom: 30,
    right: 30,
    elevation: 5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 35,
    fontWeight: '600'
  },
});