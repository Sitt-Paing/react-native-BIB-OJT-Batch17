import { useState } from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';


const priorities = ['High', 'Medium', 'Low'];

const MyCheckbox = ({ value, onChange }) => {
  return (
    <View style={{ marginTop: 40 }}>
      <Text style={{ fontSize: 18, fontWeight: '700' }}>Priority</Text>
      <View style={{ flexDirection: 'row' }}>
        {priorities.map((priority, idx) => (
          <TouchableOpacity
            key={priority}
            onPress={() => onChange(priority)}
            style={styles.container}
          >
            <View
              style={[
                styles.checkbox,
                value === priority && styles.checkedCheckbox,
              ]}
            >
              {value === priority && (
                <View style={styles.innerDot} />
              )}
            </View>
            <Text style={styles.label}>{priority}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
    marginRight: 40,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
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
    width: 8,
    height: 8,
    borderRadius: 12,
    backgroundColor: '#fff',
    alignSelf: 'center',
  },
  label: {
    fontSize: 16,
  },
});

export default MyCheckbox;