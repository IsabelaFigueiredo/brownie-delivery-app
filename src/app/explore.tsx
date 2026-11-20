import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { products } from "@/constants/products";
import { useState, } from "react";


export default function ExploreScreen() {
   const [pesquisa, setPesquisa] = useState("");

    return (
      <ScrollView 
      contentContainerStyle={styles.content}
      style={styles.container}>

        <Text style={styles.titulo}>Nosso cardápio</Text>

        <TextInput
          style={styles.pesquisa}
          placeholder="Buscar brownie..."
          value={pesquisa}
          onChangeText={setPesquisa}
        />

        {products.map((produto) => (
          <View  key={produto.id} style={styles.card}>
            <Image
              source={produto.image}
              style={styles.imagem}
              resizeMode="contain"
            />

            <View style= {styles.info}>
              <Text style={styles.nome}>{produto.name}</Text>
              <Text style={styles.descric}>{produto.description}</Text>
              <Text style={styles.preco}>R${produto.price}</Text>

            </View>
          </View>

          
        ))}
      </ScrollView>
    );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    paddingHorizontal: 5,
  },

  content: {
    padding: 23,
  },

  titulo: {
    fontSize: 24,
    fontWeight: "800",
    color: "#542815",
    marginBottom: 16,
  },

  pesquisa: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D8C5B8",
    borderRadius: 12,
    padding: 12,
  },

  card:{
    flexDirection: "row",
    alignItems:"center",
    backgroundColor: "#fcf7efea",
    borderRadius: 16,
    padding:19,
    marginBottom: 5,
    marginTop:15,

  },

  imagem:{
    width:110,
    height:110,
    marginRight:12,

  },
  
  info:{
    flex:1
  },

  nome:{
    fontSize:16,
    fontWeight:"bold",
    color: "#72833f"
  },

  descric:{
    fontSize:10,
    fontWeight:"condensed",
    color: "#434b2e",
    marginTop:6,
  },

  preco:{
    fontSize:12,
    fontWeight:"bold",
    color: "#382626",
    marginTop:6,
  }
});