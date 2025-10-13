import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';


export default function HomeScreen({ navigation}) {
  const [tasks, setTasks] = useState([]);

  const loadTasks = async () => {
    const res = await AsyncStorage.getItem('tasks');
    if (res) {
      setTasks(JSON.parse(res));
    } else {
      setTasks([]);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', loadTasks);
    return unsubscribe;
  }, [navigation]);



  async function toggleCheckbox(idx) {
    const updated = tasks.map((task, i) =>
      i === idx ? { ...task, checked: !task.checked } : task
    );
    setTasks(updated);
    await AsyncStorage.setItem('tasks', JSON.stringify(updated));
  }

  const renderTask = ({ item, index }) => (
    <View style={{ marginBottom: 10, alignItems: 'center' }}>
      <TouchableOpacity
        style={styles.taskBlock}
        onPress={() => navigation.navigate('Details', { task: item, idx: index })}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <TouchableOpacity
            onPress={() => toggleCheckbox(index)}
          >
            <View
              style={[
                styles.checkbox,
                item.checked && styles.checkedCheckbox,
              ]}
            >
              {item.checked && (
                <View style={styles.innerDot} />
              )}
            </View>
          </TouchableOpacity>
          <Text style={styles.colorText}>{item.task}</Text>
        </View>
        <Text style={{ color: '#888', marginLeft: 34 }}>{item.category} | {item.level}</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.listContainer}>
        <Text style={styles.heading}>To Do List</Text>
        <FlatList
          data={tasks}
          renderItem={renderTask}
          showsVerticalScrollIndicator={false}
          keyExtractor={(item, idx) => item.task + item.category + item.level + idx}
          ListEmptyComponent={<Text style={{ textAlign: 'center', color: '#888' }}>No tasks yet.</Text>}
        />
      </View>

      <TouchableOpacity
  style={styles.addBtn}
  onPress={() => navigation.navigate('Details')}
>
  <Text style={styles.addText}>Add Task</Text>
</TouchableOpacity>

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
    //alignItems: 'center',
  },

  heading: {
    color: '#ffffff',
    fontSize: 25,
    fontWeight: '700',
    alignSelf: 'center',
    marginBottom: 20,
  },

  addBtnContainer: {
    flex: 0.2,
  },

  addBtn: {
    backgroundColor: '#4FB7B3',
    width: '60%',
    paddingVertical: 15,
    borderRadius: 20,
    alignSelf: 'center',
    alignItems: 'center'
  },

  addText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },

  taskBlock: {
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
    width: '100%',
    marginBottom: 10,
  },
  colorText: {
    color: '#333',
    fontWeight: 'bold',
    fontSize: 16,
  },

  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 2,
    borderWidth: 2,
    borderColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    backgroundColor: '#fff',
  },
  checkedCheckbox: {
    backgroundColor: '#4FB7B3',
    borderColor: '#4FB7B3',
  },
  innerDot: {
    width: 5,
    height: 5,
    borderRadius: 1,
    backgroundColor: '#fff',
    alignSelf: 'center',
  },
})