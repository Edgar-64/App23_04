import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { DrawerNavigationProp } from "@react-navigation/drawer";
import { Drawer } from "expo-router/drawer";
import SignInView from "../features/signin/SignInView";
import SignUpView from "../features/signup/SignUpView";
import { Button } from "../components/atoms/Button";
type DrawerNavProp = DrawerNavigationProp<any>;

interface PropsCabecalho {
  navigation: DrawerNavProp;
}

const CabecalhoCustomizado = ({ navigation }: PropsCabecalho) => {
  return (
    <View style={estilos.container}>
      <View style={estilos.bloco}>
        <Text style={estilos.textoEscola}>SENAI Taubaté - Félix Guisard</Text>
      </View>

      <View style={estilos.blocoCentro}>
        <Image
          source={{
            uri: "https://logodownload.org/wp-content/uploads/2019/08/senai-logo-1.png",
          }}
          style={estilos.logo}
          resizeMode="contain"
        />
        
      </View>

      
      <TouchableOpacity
        style={estilos.blocoDireita}
        onPress={() => navigation.navigate("configuracoes")}
      >
        
        <Ionicons name="settings-outline" size={24} color="black" />
      </TouchableOpacity>
    </View>
  );
};

export default function LayoutDrawer() {
  return (
    <Drawer
      screenOptions={({ navigation }) => ({
        header: () => (
          <CabecalhoCustomizado navigation={navigation as DrawerNavProp} />
        ),
        drawerPosition: "left",
      })}
    >
      <Drawer.Screen
        name="(tabs)"
        options={{
          drawerLabel: "Início",
          title: "Principal",
        }}
      />
    </Drawer>
  );
}

const estilos = StyleSheet.create({
  container: {
    height: 100,
    paddingTop: 40,
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  
  bloco: {
    flex: 1,
    alignItems: "flex-start",
  },
  blocoCentro: {
    flex: 2,
    alignItems: "center",
  },
  blocoDireita: {
    flex: 1,
    alignItems: "flex-end",
  },
  textoEscola: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#333",
  },
  logo: {
    width: 90,
    height: 30,
  },
});
