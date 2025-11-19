import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const SwapButton = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.icon}>Swap</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 44,
    height: 44,
    backgroundColor: '#1A1A1A',
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 5,
    borderColor: '#000000',
    marginVertical: -22,
    zIndex: 10,
  },
  icon: {
    fontSize: 20,
    color: '#666666',
  },
});

export default SwapButton;