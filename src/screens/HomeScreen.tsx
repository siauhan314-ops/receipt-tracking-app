import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../App';

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

interface Props {
  navigation: HomeScreenNavigationProp;
}

interface HomeScreenState {
  recentExpenses: any[];
}

class HomeScreen extends React.Component<Props, HomeScreenState> {
  constructor(props: Props) {
    super(props);
    this.state = {
      recentExpenses: [],
    };
  }

  navigateToAddReceipt = () => {
    this.props.navigation.navigate('InnerPage', { title: 'Add Receipt' });
  };

  navigateToHistory = () => {
    this.props.navigation.navigate('InnerPage', { title: 'Receipt History' });
  };

  renderEmptyState = () => (
    <View style={styles.emptyStateContainer}>
      <Text style={styles.emptyStateTitle}>No receipts yet</Text>
      <Text style={styles.emptyStateSubtitle}>
        Start tracking your expenses by adding your first receipt
      </Text>
    </View>
  );

  renderRecentExpenses = () => {
    if (this.state.recentExpenses.length === 0) {
      return this.renderEmptyState();
    }

    return (
      <View style={styles.recentExpensesContainer}>
        <Text style={styles.sectionTitle}>Recent Expenses</Text>
        {this.state.recentExpenses.map((expense, index) => (
          <View key={index} style={styles.expenseItem}>
            <Text style={styles.expenseText}>{expense.description}</Text>
            <Text style={styles.expenseAmount}>${expense.amount}</Text>
          </View>
        ))}
      </View>
    );
  };

  render() {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          <View style={styles.header}>
            <Text style={styles.welcomeText}>Welcome to Receipt Tracker</Text>
            <Text style={styles.subtitleText}>
              Keep track of your expenses easily
            </Text>
          </View>

          <View style={styles.quickActionsContainer}>
            <TouchableOpacity
              style={styles.quickActionButton}
              onPress={this.navigateToAddReceipt}
            >
              <Text style={styles.quickActionButtonText}>Add Receipt</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.quickActionButton}
              onPress={this.navigateToHistory}
            >
              <Text style={styles.quickActionButtonText}>View History</Text>
            </TouchableOpacity>
          </View>

          {this.renderRecentExpenses()}
        </ScrollView>
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 20,
  },
  header: {
    marginBottom: 30,
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitleText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  quickActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 30,
  },
  quickActionButton: {
    backgroundColor: '#4A90E2',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 8,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  quickActionButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  emptyStateContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 10,
  },
  emptyStateSubtitle: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    lineHeight: 24,
  },
  recentExpensesContainer: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  expenseItem: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  expenseText: {
    fontSize: 16,
    color: '#333',
  },
  expenseAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#4A90E2',
  },
});

export default HomeScreen;