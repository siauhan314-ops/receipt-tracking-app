import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../../App';

type InnerPageNavigationProp = StackNavigationProp<RootStackParamList, 'InnerPage'>;

interface Props {
  navigation: InnerPageNavigationProp;
  route: {
    params: {
      title: string;
    };
  };
}

interface State {
  isLoading: boolean;
  error: string | null;
}

class InnerPageTemplate extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      isLoading: false,
      error: null,
    };
  }

  handleBack = () => {
    this.props.navigation.goBack();
  };

  renderLoading = () => (
    <View style={styles.loadingContainer}>
      <ActivityIndicator size="large" color="#4A90E2" />
      <Text style={styles.loadingText}>Loading...</Text>
    </View>
  );

  renderError = () => (
    <View style={styles.errorContainer}>
      <Text style={styles.errorTitle}>Error</Text>
      <Text style={styles.errorMessage}>{this.state.error}</Text>
      <TouchableOpacity
        style={styles.retryButton}
        onPress={() => this.setState({ error: null })}
      >
        <Text style={styles.retryButtonText}>Try Again</Text>
      </TouchableOpacity>
    </View>
  );

  renderContent = () => {
    const { title } = this.props.route.params;

    return (
      <View style={styles.contentContainer}>
        <Text style={styles.pageTitle}>{title}</Text>
        <Text style={styles.pageDescription}>
          This is a template page for {title.toLowerCase()}. You can customize
          this content based on your specific requirements.
        </Text>

        {/* Add your specific content here based on the page type */}
        {title === 'Add Receipt' && this.renderAddReceiptContent()}
        {title === 'Receipt History' && this.renderHistoryContent()}
      </View>
    );
  };

  renderAddReceiptContent = () => (
    <View style={styles.specificContent}>
      <Text style={styles.contentTitle}>Add New Receipt</Text>
      <Text style={styles.contentText}>
        Here you would have a form to add a new receipt with fields like:
      </Text>
      <View style={styles.featureList}>
        <Text style={styles.featureItem}>• Receipt image upload</Text>
        <Text style={styles.featureItem}>• Amount input</Text>
        <Text style={styles.featureItem}>• Category selection</Text>
        <Text style={styles.featureItem}>• Date picker</Text>
        <Text style={styles.featureItem}>• Notes/description</Text>
      </View>
    </View>
  );

  renderHistoryContent = () => (
    <View style={styles.specificContent}>
      <Text style={styles.contentTitle}>Receipt History</Text>
      <Text style={styles.contentText}>
        Here you would display a list of all your receipts with:
      </Text>
      <View style={styles.featureList}>
        <Text style={styles.featureItem}>• Receipt thumbnails</Text>
        <Text style={styles.featureItem}>• Amount and date</Text>
        <Text style={styles.featureItem}>• Search and filter options</Text>
        <Text style={styles.featureItem}>• Export functionality</Text>
        <Text style={styles.featureItem}>• Delete/edit options</Text>
      </View>
    </View>
  );

  render() {
    const { isLoading, error } = this.state;

    return (
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          {isLoading && this.renderLoading()}
          {error && this.renderError()}
          {!isLoading && !error && this.renderContent()}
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#e74c3c',
    marginBottom: 10,
  },
  errorMessage: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: '#4A90E2',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 5,
  },
  retryButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  contentContainer: {
    flex: 1,
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  pageDescription: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
    lineHeight: 24,
  },
  specificContent: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
  },
  contentTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  contentText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 15,
    lineHeight: 24,
  },
  featureList: {
    marginTop: 10,
  },
  featureItem: {
    fontSize: 16,
    color: '#4A90E2',
    marginBottom: 8,
    lineHeight: 24,
  },
});

export default InnerPageTemplate;