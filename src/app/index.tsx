import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import Bienvenida from "../components/Bienvenida";
import MiTitulo from "../components/Titulo";

export default function HomeScreen() {
  const [mostrar, setMostrar] = useState(false);

  return (
    <View style={styles.container}>
      {mostrar ? (
        <>
          <Bienvenida />

          <TouchableOpacity
            style={styles.button}
            onPress={() => setMostrar(false)}
          >
            <Text style={styles.buttonText}>VOLVER</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <MiTitulo />

          <TouchableOpacity
            style={styles.button}
            onPress={() => setMostrar(true)}
          >
            <Text style={styles.buttonText}>INGRESAR</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EDE7F6",
    justifyContent: "center",
    alignItems: "center",
  },
  button: {
    backgroundColor: "#673AB7",
    padding: 15,
    borderRadius: 12,
    marginTop: 20,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 18,
  },
});
