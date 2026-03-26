import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ContatoScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contato</Text>

      <Text>📞 Telefone: (19) 99418-7370</Text>
      <Text>💬 WhatsApp: (19) 99418-7370</Text>
      <Text>📍 Endereço: Rua Cezar moranza </Text>
      <Text>🏢 CNPJ: 13.174-405</Text>

      <Text style={styles.extra}>
        Atendimento de segunda a sexta das 8h às 18h.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  extra: { marginTop: 20 }
});