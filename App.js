import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, SafeAreaView, StatusBar } from 'react-native';
import CepScreen from './CepScreen';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      {}
      <StatusBar barStyle="dark-content" backgroundColor="#F5F7FA" />
      
      {}
      <CepScreen />
      
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
