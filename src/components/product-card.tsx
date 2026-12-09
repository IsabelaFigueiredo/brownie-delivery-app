
import {
  Image,
  ImageSourcePropType,
  Text,
  TouchableOpacity,
  View,
} from "react-native";


type ProductCardProps = {
  name:string;
  price: number;
  image: ImageSourcePropType;
  
  onAdd: () => void;  
};

export default function ProductCard({
   name,
  price,
  image,
  
  onAdd,
}: ProductCardProps) {
  return (
    <View className="bg-[#FFF3E6] rounded-[15px] mb-[15px]  w-[48%]">
      <Image
        source={image}
        className="w-full h-[110px]" resizeMode="contain"
      />
      

      <View className="p-[15px]">
        <Text className="text-[18px] font-bold text-[#3E2723]">
          {name}
        </Text>

        

        <Text className="text-[18px] font-bold text-[#5D4037] mt-[10px]">
          R$ {price.toFixed(2)}
        </Text>

        <TouchableOpacity
        onPress={onAdd}
        className="bg-[#5D4037] p-[12px] rounded-[10px] items-center mt-[12px]">
          <Text className="text-[#ffffff] font-bold">
            Adicionar ao carrinho
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}


;
