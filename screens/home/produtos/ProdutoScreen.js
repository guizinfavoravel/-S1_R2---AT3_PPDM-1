import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, Button, Alert, ScrollView } from 'react-native';

export default function ProdutosScreen() {

const produtos = [
  { id: 1, nome: "Pneu Speed", 
    preco: 20, 
    pix: 18, 
    imagem: require('../img/Pneu_Speed.jpg') },
    
  { id: 2, nome: "Pneu Turbo", 
    preco: 25, 
    pix: 22, 
    imagem: require('../img/Pneu_Turbo.jpg') },

  { id: 3, 
    nome: "Pneu Preto", 
    preco: 30, 
    pix: 27, 
    imagem: require('../img/Pneu_Preto.webp') },

  { id: 4, 
    nome: "Pneu Drift", 
    preco: 28, 
    pix: 25, 
    imagem: require('../img/Pneu_Drift.jpg') },

  { id: 5, 
    nome: "Pneu Colorido", 
    preco: 35, 
    pix: 30, 
    imagem: require('../img/Pneu_Colorido.jpg') },
];

  return (
    <ScrollView style={styles.container}>
      {produtos.map((produto) => (
        <ProdutoItem key={produto.id} produto={produto} />
      ))}
    </ScrollView>
  );
}

function ProdutoItem({ produto }) {
  const [quantidade, setQuantidade] = useState(1);

  return (
    <View style={styles.card}>
      <Image
  source={produto.imagem}
  style={styles.image}
/>

      <Text style={styles.nome}>{produto.nome}</Text>
      <Text>Preço: R$ {produto.preco}</Text>
      <Text>PIX: R$ {produto.pix}</Text>

      <View style={styles.qtdContainer}>
        <Button title="-" onPress={() => quantidade > 1 && setQuantidade(quantidade - 1)} />
        <Text>{quantidade}</Text>
        <Button title="+" onPress={() => setQuantidade(quantidade + 1)} />
      </View>

      <Button
        title="Adicionar ao carrinho"
        onPress={() => Alert.alert("Sucesso", "Produto adicionado ao carrinho")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 10 },
  card: {
    backgroundColor: '#eee',
    padding: 15,
    marginBottom: 10,
    borderRadius: 10
  },
  image: { 
  width: 100, 
  height: 100, 
  alignSelf: 'center',
  borderRadius: 10
},
  nome: { 
    fontWeight: 'bold', 
    fontSize: 18 },
    qtdContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10
  }
});