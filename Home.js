import { ImageBackground, StyleSheet } from 'react-native';

export default function Home() {
  return (
    <ImageBackground
      source={require('./assets/bg.jpg')}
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