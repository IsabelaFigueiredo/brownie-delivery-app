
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
  description: string;
  onAdd: () => void;  
};

export default function ProductCard({
   name,
  price,
  image,
  description,
  onAdd,
}: ProductCardProps) {
  return (
    <View className="bg-[#FFF3E6] rounded-[15px] mb-[15px]">
      <Image
        source={image}
        className="w-full h-[170px]"
      />
      

      <View className="p-[15px]">
        <Text className="text-[18px] font-bold text-[#3E2723]">
          {name}
        </Text>

        <Text className="text-[14px] text-[#666666] mt-[5px]">
          {description}
        </Text>

        <Text className="text-[18px] font-bold text-[#5D4037] mt-[10px]">
          R$ {price.toFixed(2)}
        </Text>

        <TouchableOpacity
          onPress={onAdd}
          className="bg-[#5D4037] p-[12px] rounded-[10px] items-center mt-[12px]"
        >
          <Text className="text-[#ffffff] font-bold">
            Adicionar ao carrinho
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}


;
