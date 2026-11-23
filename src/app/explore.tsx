import { products } from "@/constants/products";
import { useState } from "react";
import { FlatList, Image, Text, TextInput, View } from "react-native";

function normalizar(texto: string) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export default function ExploreScreen() {
  const [pesquisa, setPesquisa] = useState("");

  const produtosFiltrados = products.filter((produto) =>
    normalizar(produto.name).includes(normalizar(pesquisa))
  );

  return (
    <View className="flex-1 bg-white px-[23px] pt-[23px]">
      <Text className="mb-[16px] text-[24px] font-extrabold text-marrom-800">
        Nosso cardápio
      </Text>

      <TextInput
        className="rounded-[12px] border border-[#D8C5B8] bg-white p-[12px]"
        placeholder="Buscar brownie..."
        placeholderTextColor="#9A8579"
        value={pesquisa}
        onChangeText={setPesquisa}
        autoCorrect={false}
      />

      <FlatList
        data={produtosFiltrados}
        keyExtractor={(produto) => String(produto.id)}
        showsVerticalScrollIndicator={false}
        contentContainerClassName="gap-[15px] pt-[15px] pb-[32px]"
        ListEmptyComponent={
          <Text className="mt-[24px] text-center text-marrom-900">
            Nenhum brownie encontrado 😕
          </Text>
        }
        renderItem={({ item: produto }) => (
          <View className="flex-row items-center rounded-[16px] bg-creme-100 p-[19px]">
            <Image
              source={produto.image}
              className="mr-[12px] h-[110px] w-[110px]"
              resizeMode="contain"
            />
            <View className="flex-1">
              <Text className="text-[16px] font-bold text-verde-700">
                {produto.name}
              </Text>
              <Text className="mt-[6px] text-[13px] text-[#434b2e]">
                {produto.description}
              </Text>
              <Text className="mt-[6px] text-[14px] font-bold text-[#382626]">
                R$ {produto.price.toFixed(2).replace(".", ",")}
              </Text>
            </View>
          </View>
        )}
      />
    </View>
  );
}