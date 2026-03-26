import React from 'react';
import { View, Text, StyleSheet, Button, Image } from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      
      <Image
        source={{ uri: 'https://via.placeholder.com/150' }}
        style={styles.logo}
      />

      <Text style={styles.title}>Loja Turbo Wheels</Text>
      <Text style={styles.description}>
        Somos uma loja especializada em pneus para carrinhos Hot Wheels,
        oferecendo qualidade e desempenho para suas mini máquinas!
      </Text>

      <Button
        title="Ver Produtos"
        onPress={() => navigation.navigate('Produtos')}
      />

      <Button
        title="Contato"
        onPress={() => navigation.navigate('Contato')}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  
  container: { 
    flex: 1, 
    alignItems: 'center', 
    justifyContent: 'center', 
    padding: 20 },

  logo: { 
    width: 150, 
    height: 150, 
    marginBottom: 20 },

  title: { 
    fontSize: 24, 
    fontWeight: 'bold' },

  description: { 
    textAlign: 'center', 
    marginVertical: 15 }
});