import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface Props {
  currency: string;
}

const CurrencySelector: React.FC<Props> = ({ currency }) => {
  return (
    <TouchableOpacity style={styles.container}>
      <Text style={styles.text}>{currency}</Text>
      <Ionicons name="chevron-down" size={18} color="#888" />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#333333',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  text: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 16,
    marginRight: 6,
  },
});

export default CurrencySelector;