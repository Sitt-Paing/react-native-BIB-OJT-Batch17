import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';

const data = [
  { label: 'School', value: 'School' },
  { label: 'Job', value: 'Job' },
  { label: 'Personal', value: 'Personal' },
];

const MyDropdown = ({ value, onChange }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.category}>Category</Text>
      <Dropdown
        style={styles.dropdown}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        data={data}
        labelField="label"
        valueField="value"
        placeholder="Select an option"
        value={value}
        onChange={item => {
          onChange(item.label);
        }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 40,
  },

  category: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
  },
  dropdown: {
    height: 45,
    borderColor: 'gray',
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 8,
  },
  placeholderStyle: {
    fontSize: 16,
  },
  selectedTextStyle: {
    fontSize: 16,
  },

});

export default MyDropdown;