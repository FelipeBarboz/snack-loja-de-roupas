import React, { useContext } from "react";
import { View, Text, FlatList, Image, StyleSheet } from "react-native";
import { CartContext } from "../context/cartContext";

export default function CartScreen() {

  const { cart } = useContext(CartContext);

  return (
    <View style={styles.container}>
      
      <FlatList
        data={cart}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.itemContainer}>
            
            <Image
              source={{ uri: item.imagem }}
              style={styles.imagem}
            />

            <View>
              <Text style={styles.nome}>{item.nome}</Text>
              <Text>Quantidade: {item.quantidade}</Text>
              <Text>R$ {item.preco}</Text>
            </View>

          </View>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20
  },

  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15
  },

  imagem: {
    width: 60,
    height: 60,
    marginRight: 10
  },

  nome: {
    fontSize: 16,
    fontWeight: "bold"
  }

});