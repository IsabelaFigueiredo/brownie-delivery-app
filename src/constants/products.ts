
import type { ImageSourcePropType } from "react-native";

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: ImageSourcePropType;
};

export const products: Product[] = [
  {
    id: "1",
    name: "Brownie Tradicional",
    description: "Brownie macio com sabor de chocolate.",
    price: 8.90,
    category: "Tradicionais",
    image: require("../../assets/brownie-tradicional.png"),
  },
  {
    id: "2",
    name: "Brownie Chocolate Intenso",
    description: "Chocolate intenso e textura cremosa.",
    price: 10.90,
    category: "Tradicionais",
    image: require("../../assets/brownie-choco-intenso.png"),
  },
  {
    id: "3",
    name: "Brownie Frutas Vermelhas ",
    description: "Brownie com recheio de  geleia artesanal de frutas vermelhas .",
    price: 13.90,
    category: "Recheados",
    image: require("../../assets/brownie-frutos.png"),
  },
  {
    id: "4",
    name: "Brownie Caramelo",
    description: "Brownie recheado com doce de leite e noz pecã.",
    price: 12.90,
    category: "Recheados",
    image: require("../../assets/brownie-caramelo.png"),
  },
  {
    id: "5",
    name: "Brownie Ninho Maltado",
    description: "Brownie com cobertura de creme de leite ninho.",
    price: 12.90,
    category: "Especiais",
    image: require("../../assets/brownie-ninho.png"),
  },
  {
    id: "6",
    name: "Brownie de Pistache",
    description: "Brownie com cobertura de pistache italiano.",
    price: 14.90,
    category: "Especiais",
    image: require("../../assets/brownie-pistache.png"),
  },
  {
    id: "7",
    name: "Brownie de Nutella",
    description: "Brownie com cobertura de nutella e avelã.",
    price: 13.90,
    category: "Especiais",
    image: require("../../assets/brownie-nutella.png"),
  },
];
