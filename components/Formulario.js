import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';

const ScanForm = ({ onSubmit }) => {
  const [asunto, setAsunto] = useState('');
  const [numOficio, setNumOficio] = useState('');
  const [tipo, setTipo] = useState('');

  const handleSave = () => {
    onSubmit({ asunto, numOficio, tipo });
  };

  return (
    <View style={styles.wrapper}>
      <Text style={styles.title}>Datos para enviar al sistema</Text>

      <Text style={styles.label}>Asunto</Text>
      <TextInput
        style={styles.input}
        value={asunto}
        onChangeText={setAsunto}
        placeholder="Ej. Solicitud de apoyo"
      />

      <Text style={styles.label}>Número de oficio</Text>
      <TextInput
        style={styles.input}
        value={numOficio}
        onChangeText={setNumOficio}
        placeholder="Ej. OF-2025-001"
      />

      <Text style={styles.label}>Tipo</Text>
      <TextInput
        style={styles.input}
        value={tipo}
        onChangeText={setTipo}
        placeholder="Ej. Oficio, Memorándum, Circular..."
      />

      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Enviar al sistema</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    elevation: 3,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  label: {
    fontSize: 13,
    marginTop: 8,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    fontSize: 14,
    backgroundColor: '#fafafa',
  },
  button: {
    marginTop: 14,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#004aad',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default ScanForm;
