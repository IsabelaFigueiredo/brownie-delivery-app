import { useState } from "react";
import {
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import ProductCard from "../components/product-card";
import { products, type Product } from "../constants/products";

export default function HomeScreen() {
  const [cart, setCart] = useState<Product[]>([]);


  function addToCart (produto: Product){
    setCart((current) => [...current,produto]);
  }
  
  function removeFromCart(index: number){
    setCart((current)=>
    current.filter((_, itemIndex)=> itemIndex !== index));
  }
  
  return (
    <ScrollView 
      className="flex-1 bg-white px-[20px]"
      showsVerticalScrollIndicator={false}
      contentContainerClassName="pt-[16px] pb-[32px]">

      <View className="mb-[25px] mt-[50px]">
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

            <Text className="text-[#fff3df] text-[29px] font-extrabold mt-[8px]">
              Seu trio de favoritos
            </Text>

            <Text className=" text-[#fff3df] text-[15px] mt-[8px]">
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
        className="bg-[#FAE7C8] px-[18px] py-[11px] rounded-[14px] mt-[10px] self-start "
        
        accessibilityRole="button">
          
          <Text className="text-[#4A2113] font-bold">Aproveitar</Text>
        </TouchableOpacity>
      </View>

      <Text className="text-[22px] font-extrabold mt-[30px] mb-[10px] text-[#4a2113]">
        Categorias
      </Text>

      <View className="flex-row justify-between gap-4">

        <TouchableOpacity 
          className="w-[30%] bg-[#F9EFE2] py-[18px] rounded-[16px] items-center border-[0.5px] border-[#e9dbcb]"
          
          accessibilityRole="button"
          accessibilityLabel="Ver brownies clássicos">
          <Image
            source={require("../../assets/brownie-tradicional.png")}
            className="w-[100%] h-[70px] mb-[8px]"
            resizeMode="contain"
          />
          
          <Text className="text-[#4A2113] text-[13px] font-extrabold text-center" >Clássicos</Text>
        </TouchableOpacity>

         <TouchableOpacity 
          className="w-[30%] bg-[#F9EFE2] py-[18px] rounded-[16px] items-center border-[0.5px] border-[#e9dbcb]"
          
          accessibilityRole="button"
          accessibilityLabel="Ver brownies recheados">

            <Image
            source={require("../../assets/brownie-caramelo.png")}
            className="w-[100%] h-[70px] mb-[8px]"
            resizeMode="contain"
          />
          
          <Text className="text-[#4A2113] text-[13px] font-extrabold text-center" >Recheados</Text>
        </TouchableOpacity>

         <TouchableOpacity 
          className="w-[30%] bg-[#F9EFE2] py-[18px] rounded-[16px] items-center border-[0.5px] border-[#e9dbcb]"
          
          accessibilityRole="button"
          accessibilityLabel="Ver brownies especiais">

            <Image
            source={require("../../assets/brownie-frutos.png")}
            className="w-[100%] h-[70px] mb-[8px]"
            resizeMode="contain"
          />
          
          <Text className="text-[#4A2113] text-[13px] font-extrabold text-center" >Especiais</Text>
        </TouchableOpacity>

      </View>

      <Text className="text-[22px] font-extrabold mt-[30px] mb-[15px] text-[#4a2113]">
        Destaques da Semana
      </Text>

      <View className="flex-row justify-between flex-wrap">
        {products.map((produto) => (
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
    
    </ScrollView>
  );
}



