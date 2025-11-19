import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import BalanceCard from '../components/BalanceCard';
import SwapButton from '../components/SwapButton';
import FeeRow from '../components/FeeRow';

const ExchangeScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity>
            <Ionicons name="chevron-back" size={28} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.title}>Exchange</Text>
          <Image
            source={require('../assets/icons/bell.png')}
            style={styles.bell}
          />
        </View>

        {/* ETH Card (To) */}
        <BalanceCard
          icon={require('../assets/icons/eth.png')}
          currency="ETH"
          amount="12,695"
          balanceLabel="Balance"
          balanceValue="293.0187"
          isSelected={true}
        />

        {/* Swap Button */}
        <SwapButton />

        {/* USD Card (From) */}
        <BalanceCard
          icon={require('../assets/icons/usd.png')}
          currency="USD"
          amount="43,937.4"
          balanceLabel="Balance"
          balanceValue="12,987.21"
          isUSD={true}
        />

        {/* Exchange Rate */}
        <Text style={styles.rate}>1 ETH = 3,461.02 USD</Text>

        {/* Buy Button */}
        <TouchableOpacity style={styles.buyButton}>
          <Text style={styles.buyText}>Buy ETH</Text>
        </TouchableOpacity>

        {/* Fee Details */}
        <View style={styles.feeSection}>
          <FeeRow label="Estimate fee" value="4.28 usd" />
          <FeeRow label="You will receive" value="43,941.68 USD" highlight />
          <FeeRow label="Spread" value="0.2%" />
          <FeeRow label="Gas fee" value="0.0045 ETH" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  scrollContent: {
    padding: 16,
    paddingTop: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  bell: {
    width: 24,
    height: 24,
  },
  rate: {
    color: '#888888',
    fontSize: 14,
    textAlign: 'center',
    marginVertical: 20,
  },
  buyButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 30,
    paddingVertical: 18,
    alignItems: 'center',
    marginVertical: 10,
  },
  buyText: {
    color: '#000000',
    fontSize: 17,
    fontWeight: '700',
  },
  feeSection: {
    marginTop: 10,
    paddingHorizontal: 10,
  },
});

export default ExchangeScreen;