import { StyleSheet, Text } from "react-native";

export default function Titulo() {
  return <Text style={styles.titulo}>Bienvenido</Text>;
}

const styles = StyleSheet.create({
  titulo: {
    fontSize: 50,
    fontWeight: "bold",
    color: "#640372d2",
  },
});
