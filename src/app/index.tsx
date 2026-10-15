import {
  ScrollView,
  StyleSheet,
  View
} from "react-native";

export default function HomeScreen() {
  return(
    <ScrollView style={StyleSheet.container}>
      <View style={styles.header}>
        <text style={StyleSheet.greeting}>
          Olá
        </text>
      </View>
    </ScrollView>
  )
}
