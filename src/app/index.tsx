import { router } from "expo-router";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";



export default function HomeScreen() {

  function abrirCardapio() {
    router.push("/explore");
  }
  return (
    <ScrollView 
      style={styles.container}
      contentContainerStyle={styles.content}
    >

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
            source={require("../../assets/trio.png")}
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

        <TouchableOpacity 
          style={styles.category}
          onPress={abrirCardapio}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel="Ver brownies clássicos">
          <Image
            source={require("../../assets/brownie-tradicional.png")}
            style={styles.categoryImage}
            resizeMode="contain"
          />
          
          <Text style={styles.categoryname} >Clássicos</Text>
        </TouchableOpacity>

         <TouchableOpacity 
          style={styles.category}
          onPress={abrirCardapio}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel="Ver brownies recheados">

            <Image
            source={require("../../assets/brownie-caramelo.png")}
            style={styles.categoryImage}
            resizeMode="contain"
          />
          
          <Text style={styles.categoryname} >Recheados</Text>
        </TouchableOpacity>

         <TouchableOpacity 
          style={styles.category}
          onPress={abrirCardapio}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel="Ver brownies especiais">

            <Image
            source={require("../../assets/brownie-frutos.png")}
            style={styles.categoryImage}
            resizeMode="contain"
          />
          
          <Text style={styles.categoryname} >Especiais</Text>
        </TouchableOpacity>

      </View>

      <Text style={styles.sectionTitle}>
        Destaques
      </Text>

      <View style={styles.categories}>

        <TouchableOpacity 
          style={styles.category2}
          onPress={abrirCardapio}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel="Ver brownie de nutella">

            <Image
            source={require("../../assets/brownie-nutella.png")}
            style={styles.categoryImage2}
            resizeMode="contain"
          />
          
          <Text style={styles.categoryname2} >Brownie de Nutella</Text>
        </TouchableOpacity>

         <TouchableOpacity 
          style={styles.category2}
          onPress={abrirCardapio}
          activeOpacity={0.8}
          accessibilityRole="button"
          accessibilityLabel="Ver brownie de pistache">

            <Image
            source={require("../../assets/brownie-pistache.png")}
            style={styles.categoryImage2}
            resizeMode="contain"
          />
          
          <Text style={styles.categoryname2} >Brownie de Pistache</Text>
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

  content: {
    paddingTop: 16,
    paddingBottom: 32,
},

  header: {
    marginTop: 50,
    marginBottom: 25,
  },

  greeting: {
    fontSize: 16,
    color: "#4A2113",
  },

  title: {
    fontSize: 28,
    fontWeight: "800",
    marginTop: 5,
    color: "#4A2113",
  },

  banner: {
    backgroundColor: "#542815",
    borderRadius: 22,
    padding: 17,
  },

  bannerRow: {
    flexDirection: "row",
    alignItems: "center",
  },

   bannerContent: {
    flex: 1,
  },

   offerBadge: {
    backgroundColor: "#C5D691",
    borderRadius: 22,
    paddingHorizontal: 10,
    paddingVertical: 6,
    alignSelf: "flex-start",
    marginBottom: 12,
  },

  offer: {
    color: "#4A2113",
    fontSize: 11,
    fontWeight: "800",
  },

  bannerTitle: {
    color: "#fff3Df",
    fontSize: 29,
    fontWeight: "800",
    marginTop: 8,
  },

  bannerText: {
    color: "#FFF3DF",
    fontSize: 15,
    marginTop: 8,
  },

  bannerImage: {
    width: 130,
    height: 180,
    top: 35,
    transform: [{ scale: 1.7 }],
    
  },

  button: {
    backgroundColor: "#FAE7C8",
    paddingVertical: 11,
    paddingHorizontal: 18,
    borderRadius: 14,
    marginTop: 10,
    alignSelf: "flex-start",
  },

  buttonText: {
    color: "#4A2113",
    fontWeight: "bold",
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "800",
    marginTop: 30,
    marginBottom: 15,
    color: "#4a2113a6"
  },

  categories: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap:8,
  },

  category: {
    width: "30%",
    backgroundColor: "#F9EFE2",
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
    borderWidth: 0.5,
    borderColor: "#e9dbcb",
    
  },

  category2: {
    width: "50%",
    backgroundColor: "#F9EFE2",
    paddingVertical: 10,
    borderRadius: 16,
    alignItems: "center",
    borderWidth: 0.5,
    borderColor: "#e9dbcb",
    
    
  },


  categoryImage: {
  width: "100%",
  height: 70,
  marginBottom: 8, // Espaço entre imagem e nome
},

categoryImage2: {
  width: "100%",
  height: 90,
  marginBottom: 8, // Espaço entre imagem e nome
},

  categoryname: {
  color: "#4A2113",
  fontSize: 13,
  fontWeight: "800",
  textAlign: "center",
},

categoryname2: {
  color: "#4A2113",
  fontSize: 15,
  fontWeight: "800",
  textAlign: "center",
},

});
