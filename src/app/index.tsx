import Titulo from "@/components/Titulo";
import { View } from "react-native";

export default function App() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#ffc1ff",
      }}
    >
      <Titulo />
    </View>
  );
}
