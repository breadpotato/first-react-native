import { StyleSheet, View } from 'react-native';
import { Button, Text, TextInput } from 'react-native-paper';

export default function Register({ navigation }) {
  return (
    <View style={styles.container}>
      <Text variant="headlineMedium" style={styles.title}>
        Register
      </Text>
      <TextInput
        label="Full Name"
        mode="outlined"
        style={styles.input}
      />
      <TextInput
        label="Email"
        mode="outlined"
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.input}
      />
      <TextInput
        label="Password"
        mode="outlined"
        secureTextEntry
        style={styles.input}
      />
      <Button
        mode="contained"
        icon="account-plus"
        onPress={() => navigation.navigate('Login')}
        contentStyle={styles.buttonContent}
      >
        Register
      </Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#ffffff',
  },
  title: {
    marginBottom: 24,
  },
  input: {
    width: '100%',
    maxWidth: 360,
    marginBottom: 12,
  },
  buttonContent: {
    height: 48,
  },
});
