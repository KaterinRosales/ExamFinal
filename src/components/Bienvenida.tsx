import { StyleSheet, Text, View } from "react-native";
import Titulo from "./Titulo";

export default function Bienvenida() {
  return (
    <View style={styles.container}>
      <Titulo />
      <Text style={styles.texto}>
        Bienvenido a tu diario puedes escribir tus pensamientos en cualquier
        momento
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignContent: "center",
    flex: 1,
  },
  texto: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#3e0447d2",
    alignContent: "center",
  },
});
