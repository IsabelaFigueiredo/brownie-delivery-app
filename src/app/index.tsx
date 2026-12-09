import { useRef, useState } from "react";
import {
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import ProductCard from "../components/product-card";
import { products, type Product } from "../constants/products";

export default function HomeScreen() {
  const [cart, setCart] = useState<Product[]>([]);
  const [busca, setBusca] = useState("");
  const [mensagem, setMensagem] = useState("");

  const scrollRef = useRef<ScrollView>(null);
  const posicaoCardapio = useRef(0);
  
  const produtosFiltrados = products.filter((produto) =>
    produto.name.toLowerCase().includes(busca.trim().toLowerCase())
  );

  const total = cart.reduce((soma, produto) => soma + produto.price, 0);

  function addToCart (produto: Product){
    setMensagem("");
    setCart((current) => [...current,produto]);
  }
  
  function removeFromCart(index: number){
    setCart((current)=>
    current.filter((_, itemIndex)=> itemIndex !== index));
  }

  function verCardapio() {
  setBusca("");
  scrollRef.current?.scrollTo({
    y: posicaoCardapio.current,
    animated: true,
  });
}

function confirmarPedido() {
  if (cart.length === 0) return;

  setMensagem(`Pedido confirmado! Total: R$ ${total.toFixed(2).replace(".", ",")}`);
  setCart([]);
}
  
  return (
    <ScrollView 
      className="flex-1 bg-[#fffaf4] px-[20px]"
      showsVerticalScrollIndicator={false}
      contentContainerClassName="pt-[16px] pb-[32px]"
      ref={scrollRef}
      keyboardShouldPersistTaps="handled">

      <Image
        source={require("../../assets/Logótipo.png")}
        className="mb-2 mt-2 h-[55px] w-[150px]"
        resizeMode="contain"
        accessibilityLabel="Brown Delivery"
      />

      <View className="mb-[20px] mt-[5px]">
        <Text className="text-base text-[#4A2113] text-[16px]">
          Que bom ter você aqui! 👋
        </Text>

        <Text className="mt-2 text-base font-bold text-amber-950">
          Itens no carrinho : {cart.length}
        </Text>

        <Text className="mt-[5px] text-[28px] font-extrabold text-[#4A2113]">
          O seu dia merece um brownie
        </Text>
      </View>

      <View className="bg-[#542815] rounded-[22px] p-[17px]">
        <View className="flex-row items-center">
          <View className="flex-1">
            <View className="bg-[#C5D691] rounded-[22px] px-[10px] py-[6px] mb-[12px] self-start">
              <Text className="text-[#4A2113] text-[11px] font-extrabold">OFERTA ESPECIAL</Text>
            </View>

            <Text className="text-[#fff3df] text-[29px] font-extrabold mt-[6px]">
              Seu trio de favoritos
            </Text>

            <Text className=" text-[#fff3df] text-[15px] mt-[6px]">
              Três brownies para adoçar o seu dia.
            </Text>
          </View>

          <Image
            source={require("../../assets/trio.png")}
            className="w-[130px] h-[180px] top-[35px] scale-[1.7]"
            resizeMode="contain"
            accessibilityLabel="Trio de brownies"
          />
        </View>
        <TouchableOpacity 
        className="bg-[#FAE7C8] px-[18px] py-[10px] rounded-[14px] mt-[8px] self-start "
        accessibilityRole="button">
          
          <Text className="text-[#4A2113] font-bold">Aproveitar</Text>
        </TouchableOpacity>
      </View>

      <View className="mt-[30px] mb-[15px] flex-row items-center justify-between">
        <Text className="mr-2 flex-shrink text-[22px] font-extrabold text-[#4A2113]">
        Destaques da Semana
        </Text>

        <TouchableOpacity onPress={verCardapio} accessibilityRole="button">
          <Text className="font-bold text-[#4A2113] underline">
           Ver cardápio
          </Text>
        </TouchableOpacity>
      </View>

      <View className="flex-row justify-between flex-wrap ">
        {products.slice(0,2).map ((produto) => (
          <ProductCard
            key={produto.id}
            name={produto.name}
            price={produto.price}
            image={produto.image} 
            
            onAdd={() => addToCart(produto)}          />
        ))} 
        
        </View>

      <Text className="text-[22px] font-extrabold mt-[30px] mb-[15px] text-[#4a2113]">
        Carrinho
      </Text>

      {cart.length === 0 && (
        <Text className="text-[#666666]">Seu carrinho está vazio.</Text>
      )}

      {cart.map((item, index) => (
      <View
        key={index}
        className="mb-3 flex-row items-center justify-between rounded-xl bg-[#F9EFE2] p-3">
    

      <Text className="flex-1" >{item.name}</Text>

      <Text className="flex-1 text-center font-bold text-[#5D4037]">
      R$ {item.price.toFixed(2)}
      </Text>

      <TouchableOpacity 
      onPress={()=> removeFromCart(index)}
      className="flex-1 items-end">
        <Text className="text-[#4a2113] font-bold">Remover</Text>
      </TouchableOpacity>
    </View>
    ))}

    <View className="mt-4 rounded-xl bg-[#F9EFE2] p-4">
      {mensagem ? (
        <Text className="text-center font-bold text-[#365320]">
          {mensagem}
        </Text>
      ) : (
    <View>
      <View className="flex-row justify-between">
        <Text className="text-lg font-bold text-[#4A2113]">
          Total do pedido
        </Text>

        <Text className="text-lg font-bold text-[#4A2113]">
          R$ {total.toFixed(2).replace(".", ",")}
        </Text>
      </View>

      {cart.length > 0 && (
        <TouchableOpacity
          onPress={confirmarPedido}
          className="mt-3 items-center rounded-xl bg-[#542815] py-3"
        >
          <Text className="font-bold text-white">Confirmar pedido</Text>
        </TouchableOpacity>
      )}
    </View>
      )}
    </View> 

    <View
  className="pt-[30px]"
  onLayout={(evento) => {
    posicaoCardapio.current = evento.nativeEvent.layout.y;
  }}
>
  <Text className="mb-3 text-[22px] font-extrabold text-[#4A2113]">
    Cardápio 
  </Text>

  <TextInput
    value={busca}
    onChangeText={setBusca}
    placeholder="Buscar brownie pelo nome"
    placeholderTextColor="#80685A"
    className="mb-4 rounded-xl bg-[#F9EFE2] px-4 py-3 text-[#4A2113]"
  />

  <View className="flex-row flex-wrap justify-between">
    {produtosFiltrados.map((produto) => (
      <ProductCard
        key={produto.id}
        name={produto.name}
        price={produto.price}
        image={produto.image}
        onAdd={() => addToCart(produto)}
      />
    ))}
  </View>

  {produtosFiltrados.length === 0 && (
    <Text className="text-[#75432B]">Nenhum brownie encontrado.</Text>
  )}
</View>
    
    </ScrollView>
  );
}



