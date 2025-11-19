import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface Props {
  label: string;
  value: string;
  highlight?: boolean;
}

const FeeRow: React.FC<Props> = ({ label, value, highlight }) => {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, highlight && styles.highlight]}>{value}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  label: {
    color: '#888888',
    fontSize: 15,
  },
  value: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  highlight: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
});

export default FeeRow;