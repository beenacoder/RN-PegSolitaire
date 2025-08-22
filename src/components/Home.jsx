// MenuPrincipal.js
import { View, Text, Pressable, ImageBackground, StyleSheet } from 'react-native';

export default function MenuPrincipal({ navigation }) {
  return (
    <ImageBackground
      source={require('../assets/madera.jpg')} // imagen de madera en carpeta assets
      style={styles.background}
    >
      <View style={styles.container}>
        <Text style={styles.title}>PEG SOLITAIRE</Text>

        <Pressable style={styles.button} onPress={() => navigation.navigate('Juego')}>
          <Text style={styles.buttonText}>Jugar</Text>
        </Pressable>

        <Pressable style={styles.button} onPress={() => navigation.navigate('Instrucciones')}>
          <Text style={styles.buttonText}>Instrucciones</Text>
        </Pressable>

        <Pressable style={styles.button} onPress={() => navigation.navigate('Creditos')}>
          <Text style={styles.buttonText}>Créditos</Text>
        </Pressable>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover',
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#f8e1a1', // dorado suave
    marginBottom: 50,
    textShadowColor: '#000',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  button: {
    backgroundColor: '#c19a6b', // marrón madera
    borderRadius: 50,
    paddingVertical: 15,
    paddingHorizontal: 40,
    marginBottom: 20,
    borderWidth: 3,
    borderColor: '#8b5e3c',
    shadowColor: '#000',
    shadowOffset: { width: 2, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 3,
    elevation: 5,
  },
  buttonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff8dc',
    textShadowColor: '#000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
});
