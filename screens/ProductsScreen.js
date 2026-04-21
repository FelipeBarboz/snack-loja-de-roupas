import { useState, useContext } from 'react';
import { Produtos } from '../data/products';
import { CartContext } from '../context/cartContext';

import {
  View,
  Text,
  Image,
  FlatList,
  TouchableOpacity,
  Button,
  StyleSheet,
} from 'react-native';

export default function ProdutosScreen() {

  const [produtoDestaque, setProdutoDestaque] = useState(Produtos[0]);
  const [quantidade, setQuantidade] = useState(1);

  const { adicionarItem } = useContext(CartContext);

  const adicionarCarrinho = () => {
    adicionarItem({
      ...produtoDestaque,
      quantidade: quantidade
    });
  };

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: produtoDestaque.imagem }}
        style={styles.imagemDestaque}
      />

      <Text style={styles.nome}>{produtoDestaque.nome}</Text>
      <Text style={styles.preco}>R$ {produtoDestaque.preco}</Text>

      <View style={styles.quantidadeContainer}>
        <TouchableOpacity
          onPress={() => setQuantidade(Math.max(1, quantidade - 1))}>
          <Text style={styles.botaoQtd}>-</Text>
        </TouchableOpacity>

        <Text style={styles.qtd}>{quantidade}</Text>

        <TouchableOpacity onPress={() => setQuantidade(quantidade + 1)}>
          <Text style={styles.botaoQtd}>+</Text>
        </TouchableOpacity>
      </View>

      <Button title="Comprar" onPress={adicionarCarrinho} />

      <FlatList
        data={Produtos}
        keyExtractor={(item) => item.id.toString()}
        style={{ marginTop: 20 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.produtoItem}
            onPress={() => {
              setProdutoDestaque(item);
              setQuantidade(1);
            }}>
            
            <Image source={{ uri: item.imagem }} style={styles.imagemLista} />

            <View>
              <Text style={styles.nomeLista}>{item.nome}</Text>
              <Text>R$ {item.preco}</Text>
            </View>

          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  imagemDestaque: {
    width: '100%',
    height: 200,
    borderRadius: 10,
  },

  nome: {
    fontSize: 22,
    marginTop: 10,
  },

  preco: {
    fontSize: 18,
    marginBottom: 10,
  },

  quantidadeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  botaoQtd: {
    fontSize: 24,
    paddingHorizontal: 10,
  },

  qtd: {
    fontSize: 18,
    marginHorizontal: 10,
  },

  produtoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },

  imagemLista: {
    width: 60,
    height: 60,
    marginRight: 10,
  },

  nomeLista: {
    fontSize: 16,
  },
});