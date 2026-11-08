import { router } from "expo-router";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const categorias = [
  {
    nome: "Clássicos",
    imagem: require("assets/brownie-tradicional.png"),
  },
  {
    nome: "Recheados",
    imagem: require("assets/brownie-caramelo.png"),
  },
  {
    nome: "Especiais",
    imagem: require("assets/brownie-frutos.png"),
  },
];

const destaques = [
  {
    nome: "Brownie de Nutella",
    imagem: require("assets/brownie-nutella.png"),
  },
  {
    nome: "Brownie de Pistache",
    imagem: require("assets/brownie-pistache.png"),
  },
];

export default function HomeScreen() {

  function abrirCardapio() {
    router.push("/explore");
  }
  return (
    <ScrollView style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.greeting}>
          Que bom ter você aqui! 👋
        </Text>

        <Text style={styles.title}>
          O seu dia merece um brownie
        </Text>
      </View>

      <View style={styles.banner}>
        <View style={styles.bannerRow}>
          <View style={styles.bannerContent}>
            <View style={styles.offerBadge}>
              <Text style={styles.offer}>OFERTA ESPECIAL</Text>
            </View>

            <Text style={styles.bannerTitle}>
              Seu trio de favoritos
            </Text>

            <Text style={styles.bannerText}>
              Três brownies para adoçar o seu dia.
            </Text>
          </View>

          <Image
            source={require("assets/trio.png")}
            style={styles.bannerImage}
            resizeMode="contain"
            accessibilityLabel="Trio de brownies"
          />
        </View>
        <TouchableOpacity 
        style={styles.button}
        onPress={abrirCardapio}
        activeOpacity={0.8}
        accessibilityRole="button"
        
        >
          <Text style={styles.buttonText}>
            Aproveitar
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>
        Categorias
      </Text>

      <View style={styles.categories}>

        <TouchableOpacity style={styles.category}>
          <Text style={styles.emoji}>🍔</Text>
          <Text>Classicos</Text>
        </TouchableOpacity>

         <TouchableOpacity style={styles.category}>
          <Text style={styles.emoji}>🍔</Text>
          <Text>Recheados</Text>
        </TouchableOpacity>

         <TouchableOpacity style={styles.category}>
          <Text style={styles.emoji}>🍔</Text>
          <Text>Especiais</Text>
        </TouchableOpacity>

      </View>

      <Text style={styles.sectionTitle}>
        Destaques
      </Text>

      <View style={styles.categories}>

        <TouchableOpacity style={styles.category}>
          <Text style={styles.emoji}>🍔</Text>
          <Text>Nossos Brownies</Text>
        </TouchableOpacity>

         <TouchableOpacity style={styles.category}>
          <Text style={styles.emoji}>🍔</Text>
          <Text>Nossos Brownies</Text>
        </TouchableOpacity>

         
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    paddingHorizontal: 20,
  },

  header: {
    marginTop: 50,
    marginBottom: 25,
  },

  greeting: {
    fontSize: 16,
    color: "#666666",
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginTop: 5,
  },

  banner: {
    backgroundColor: "#4A291C",
    borderRadius: 20,
    padding: 25,
  },

  offer: {
    color: "#ffffff",
    fontSize: 13,
    fontWeight: "bold",
  },

  bannerTitle: {
    color: "#ffffff",
    fontSize: 25,
    fontWeight: "bold",
    marginTop: 8,
  },

  bannerText: {
    color: "#ffffff",
    fontSize: 15,
    marginTop: 8,
  },

  button: {
    backgroundColor: "#ffffff",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
    marginTop: 20,
    alignSelf: "flex-start",
  },

  buttonText: {
    color: "#FE8C00",
    fontWeight: "bold",
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 30,
    marginBottom: 15,
  },

  categories: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  category: {
    width: "30%",
    backgroundColor: "#FFF3E6",
    paddingVertical: 18,
    borderRadius: 15,
    alignItems: "center",
  },

  emoji: {
    fontSize: 30,
    marginBottom: 5,
  },

});
