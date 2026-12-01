import Bienvenida from "@/components/Bienvenida";
import { View } from "react-native";
export default function App() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#ffc1ff",
        padding: 20,
      }}
    >
      <Bienvenida />
    </View>
  );
}
