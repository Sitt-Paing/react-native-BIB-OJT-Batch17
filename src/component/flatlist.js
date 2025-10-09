import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, TextInput, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function FlatListScreen() {
    const [colorName, setColorName] = useState('');
    const [colorCode, setColorCode] = useState('');
    const [colors, setColors] = useState([]);

  useEffect(() => {
    AsyncStorage.getItem('colors').then((data) => {
    setColors(JSON.parse(data));
    });
  }, []);

  const handleAddColor = async () => {
    if (colorName && colorCode) {
      const newColors = [...colors, { Name: colorName, Code: colorCode }];
      setColors(newColors);
      setColorName('');
      setColorCode('');
      await AsyncStorage.setItem('colors', JSON.stringify(newColors));
    }
  };

   const renderItem = ({ item }) => (
    <View style={{ marginBottom: 10, alignItems: 'center' }}>
        <View style={[
            styles.colorBlock,
            { backgroundColor: item.Code }
        ]}>
            <Text style={styles.colorText}>{item.Name}</Text>
        </View>
    </View>
);
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.pageContainer}>
                <TextInput
                    placeholder='Name'
                    style={styles.colorInput}
                    value={colorName}
                    onChangeText={setColorName}
                />
                <TextInput
                    placeholder='Color Code'
                    style={styles.colorInput}
                    value={colorCode}
                    onChangeText={setColorCode}
                />
                <TouchableOpacity style={styles.saveBtn} onPress={handleAddColor}>
                    <Text style={styles.saveTxt}>Save</Text>
                </TouchableOpacity>
                <FlatList
                    data={colors}
                    renderItem={renderItem}
                    keyExtractor={item => item.Code + item.Name}
                />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    pageContainer: {
        justifyContent: 'center',
        paddingHorizontal: 20,
    },
    colorInput: {
        backgroundColor: '#F6F6F6',
        width: '100%',
        paddingHorizontal: 15,
        fontSize: 16,
        borderRadius: 10,
        marginTop: 25,
        borderColor: '#E8E8E8',
        borderWidth: 1,
        height: 50,
    },
    saveBtn: {
        backgroundColor: '#3777F0',
        height: 50,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginVertical: 30,
    },
    saveTxt: {
        color: '#FFFFFF',
        fontSize: 18,
        fontWeight: '600',
    },

    colorBlock: {
        width: '100%',
            height: 80,
            borderRadius: 15,
            borderWidth: 1,
            marginTop: 10,
            justifyContent: 'center',
            alignItems: 'center',
    },

    colorText: {
        color: '#ffffff',
        fontWeight: 'bold',
        fontSize: 18,
    },
});