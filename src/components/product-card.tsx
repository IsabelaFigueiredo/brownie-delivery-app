
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import type { Product } from "src/constants/products.ts";

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({
  product,
  onAdd,
}: ProductCardProps) {
  return (
    <View style={styles.card}>
      <Image
        source={product.image}
        style={styles.image}
      />

      <View style={styles.content}>
        <Text style={styles.name}>
          {product.name}
        </Text>

        <Text style={styles.description}>
          {product.description}
        </Text>

        <Text style={styles.price}>
          R$ {product.price.toFixed(2).replace(".", ",")}
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => onAdd(product)}
        >
          <Text style={styles.buttonText}>
            Adicionar ao carrinho
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFF3E6",
    borderRadius: 15,
    marginBottom: 15,
    overflow: "hidden",
  },

  image: {
    width: "100%",
    height: 170,
  },

  content: {
    padding: 15,
  },

  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#3E2723",
  },

  description: {
    fontSize: 14,
    color: "#666666",
    marginTop: 5,
  },

  price: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#5D4037",
    marginTop: 10,
  },

  button: {
    backgroundColor: "#5D4037",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 12,
  },

  buttonText: {
    color: "#ffffff",
    fontWeight: "bold",
  },
});
