import { ImageBackground, StyleSheet } from 'react-native';

export default function Player() {
  return (
    <ImageBackground
      source={require('./assets/goat.jpg')}
      style={styles.background}
      resizeMode="cover"
    />
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
});