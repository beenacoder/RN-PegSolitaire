import { Modal, View, Text, Pressable, StyleSheet } from 'react-native';

export function TutorialModal({ visible, onClose }) {
  return (
    <Modal transparent visible={visible} animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modalBox}>
          <Text style={styles.title}>Cómo jugar Peg Solitaire</Text>
          <Text style={styles.text}>
            - Selecciona una ficha tocándola.{'\n'}
            - Salta una ficha adyacente sobre otra vacía para eliminarla.{'\n'}
            - El objetivo es quedar con una sola ficha en el tablero.
          </Text>
          <Pressable style={styles.button} onPress={onClose}>
            <Text style={styles.buttonText}>Entendido</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBox: {
    backgroundColor: '#f5f1e9',
    
    borderRadius: 10,
    width: '85%',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  text: {
    fontSize: 16,
    lineHeight: 22,
  },
  button: {
    marginTop: 18,
    backgroundColor: '#c79a66',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff8e0',
    fontWeight: '700',
    fontSize: 16,
  },
});
