import React, { useReducer } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';

const initialState = {
  formData: {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  },
  errors: {},
  isSubmitting: false,
};

const formReducer = (state, action) => {
  switch (action.type) {
    case 'UPDATE_FIELD':
      return {
        ...state,
        formData: {
          ...state.formData,
          [action.field]: action.value,
        },
        errors: {
          ...state.errors,
          [action.field]: '',
        },
      };
      
    case 'SET_ERROR':
      return {
        ...state,
        errors: action.errors,
      };
      
    case 'CLEAR_ERRORS':
      return {
        ...state,
        errors: {},
      };
      
    case 'SET_SUBMITTING':
      return {
        ...state,
        isSubmitting: action.isSubmitting,
      };
      
    case 'RESET_FORM':
      return initialState;
      
    default:
      return state;
  }
};

const RegistrationForm = () => {
  const [state, dispatch] = useReducer(formReducer, initialState);

  const updateField = (field, value) => {
    dispatch({ type: 'UPDATE_FIELD', field, value });
  };

  const validateForm = () => {
    const { formData } = state;
    const errors = {};

    // Check required fields
    if (!formData.firstName.trim()) {
      errors.firstName = 'First name is required';
    }
    
    if (!formData.lastName.trim()) {
      errors.lastName = 'Last name is required';
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      errors.email = 'Invalid email format';
    }

    // Check password length (min 6 chars)
    if (!formData.password) {
      errors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }

    // Confirm passwords match
    if (!formData.confirmPassword) {
      errors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = 'Passwords do not match';
    }

    if (Object.keys(errors).length > 0) {
      dispatch({ type: 'SET_ERROR', errors });
      return false;
    }

    dispatch({ type: 'CLEAR_ERRORS' });
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    dispatch({ type: 'SET_SUBMITTING', isSubmitting: true });

    // Simulate API call
    setTimeout(() => {
      dispatch({ type: 'SET_SUBMITTING', isSubmitting: false });
      Alert.alert('Success', 'Registration completed!');
      dispatch({ type: 'RESET_FORM' });
    }, 2000);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>User Registration</Text>
      
      <View style={styles.form}>
        {/* First Name */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>First Name</Text>
          <TextInput
            style={[styles.input, state.errors.firstName && styles.inputError]}
            value={state.formData.firstName}
            onChangeText={(value) => updateField('firstName', value)}
            placeholder="Enter your first name"
            placeholderTextColor="#999"
          />
          {state.errors.firstName && (
            <Text style={styles.errorText}>{state.errors.firstName}</Text>
          )}
        </View>

        {/* Last Name */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Last Name</Text>
          <TextInput
            style={[styles.input, state.errors.lastName && styles.inputError]}
            value={state.formData.lastName}
            onChangeText={(value) => updateField('lastName', value)}
            placeholder="Enter your last name"
            placeholderTextColor="#999"
          />
          {state.errors.lastName && (
            <Text style={styles.errorText}>{state.errors.lastName}</Text>
          )}
        </View>

        {/* Email */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={[styles.input, state.errors.email && styles.inputError]}
            value={state.formData.email}
            onChangeText={(value) => updateField('email', value)}
            placeholder="Enter your email"
            placeholderTextColor="#999"
            keyboardType="email-address"
            autoCapitalize="none"
          />
          {state.errors.email && (
            <Text style={styles.errorText}>{state.errors.email}</Text>
          )}
        </View>

        {/* Password */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Password</Text>
          <TextInput
            style={[styles.input, state.errors.password && styles.inputError]}
            value={state.formData.password}
            onChangeText={(value) => updateField('password', value)}
            placeholder="Enter your password (min 6 chars)"
            placeholderTextColor="#999"
            secureTextEntry
          />
          {state.errors.password && (
            <Text style={styles.errorText}>{state.errors.password}</Text>
          )}
        </View>

        {/* Confirm Password */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Confirm Password</Text>
          <TextInput
            style={[styles.input, state.errors.confirmPassword && styles.inputError]}
            value={state.formData.confirmPassword}
            onChangeText={(value) => updateField('confirmPassword', value)}
            placeholder="Confirm your password"
            placeholderTextColor="#999"
            secureTextEntry
          />
          {state.errors.confirmPassword && (
            <Text style={styles.errorText}>{state.errors.confirmPassword}</Text>
          )}
        </View>

        {/* Submit Button */}
        <TouchableOpacity 
          style={[styles.submitButton, state.isSubmitting && styles.submitButtonDisabled]}
          onPress={handleSubmit}
          disabled={state.isSubmitting}
        >
          <Text style={styles.submitButtonText}>
            {state.isSubmitting ? 'Submitting...' : 'Register'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
    margin: 10,
    borderRadius: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  form: {
    gap: 20,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  inputError: {
    borderColor: '#FF3B30',
  },
  errorText: {
    color: '#FF3B30',
    fontSize: 12,
    marginTop: 4,
  },
  submitButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default RegistrationForm;