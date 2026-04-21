import { Ionicons } from "@expo/vector-icons";
import { View, Image, StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

const Header = ({ logo }) => {
  const navigation = useNavigation();

  return (
    <View style={styles.header}>
      <Image
        source={logo}
        style={styles.logo}
        resizeMode="contain"
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Cart')}
      >
        <Ionicons name="cart-outline" size={28} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    width: "100%",
    padding: 20,
    backgroundColor: "#fff",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  logo: {
    width: 120,
    height: 60
  },
  button: {
    padding: 10
  }
});

export default Header;