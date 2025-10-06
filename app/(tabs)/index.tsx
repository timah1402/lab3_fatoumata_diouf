import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, StatusBar } from 'react-native';

// Import your components
import Counter from '../../components/exercise1/Counter';
import TodoList from '../../components/exercise2/TodoList';
import RegistrationForm from '../../components/exercise3/RegistrationForm';

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView style={styles.scrollView}>
        {/* Uncomment the component you want to test */}
        
        {/* Exercise 1 */}
        //  <Counter />
        
        {/* Exercise 2 */}
        // <TodoList /> 
        
        {/* Exercise 3 */}
       <RegistrationForm /> 
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollView: {
    flex: 1,
  },
});