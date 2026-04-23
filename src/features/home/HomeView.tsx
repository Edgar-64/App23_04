import { Title } from "@/src/components/atoms/Title";
import { Header } from "@/src/components/organisms/Header";
import { MainLayout } from "@/src/components/templates/MainLayout";
import { styles } from "@/src/styles/home/HomeStyle";
import { View, Text } from "react-native";
import { useHome } from "./HomeViewModel";


export default function HomeView() {
  const { user } = useHome();

  return (
      <MainLayout>
        <Header
          title="Home"
          onBack={() => console.log("voltar")}
          userName={user?.name}
          userAvatar={user?.avatar}
          onUserPress={() => console.log("Abrir perfil")}
        />

        <View style={styles.container}>
          <Title>{user ? `Olá ${user.name}` : "Carregando..."}</Title>

          {!user && <Text>Buscando dados do usuário...</Text>}
        </View>
      </MainLayout>
  );
}
