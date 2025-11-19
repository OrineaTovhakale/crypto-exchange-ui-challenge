import React from 'react';
import { View, Text, Image, StyleSheet, Dimensions } from 'react-native';
import CurrencySelector from './CurrencySelector';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width - 32;

interface BalanceCardProps {
  icon: any;
  currency: string;
  amount: string;
  balanceLabel: string;
  balanceValue: string;
  isSelected?: boolean;
  isUSD?: boolean;
}

const BalanceCard: React.FC<BalanceCardProps> = ({
  icon,
  currency,
  amount,
  balanceLabel,
  balanceValue,
  isSelected = false,
  isUSD = false,
}) => {
  return (
    <View style={[styles.card, isSelected && styles.selectedCard]}>
      <View style={styles.header}>
        <Image source={icon} style={styles.icon} />
        <CurrencySelector currency={currency} />
      </View>

      <Text style={styles.amount}>{amount}</Text>

      <View style={styles.footer}>
        <Text style={styles.balanceLabel}>{balanceLabel}</Text>
        <Text style={styles.balanceValue}>{balanceValue}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1A1A1A',
    borderRadius: 20,
    padding: 20,
    width: CARD_WIDTH,
    marginBottom: 12,
  },
  selectedCard: {
    backgroundColor: '#252525',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  icon: {
    width: 32,
    height: 32,
    marginRight: 10,
  },
  amount: {
    color: '#FFFFFF',
    fontSize: 38,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginVertical: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  balanceLabel: {
    color: '#888888',
    fontSize: 14,
  },
  balanceValue: {
    color: '#AAAAAA',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default BalanceCard;