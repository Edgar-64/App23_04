import { View, Text, Image, TouchableOpacity } from "react-native";
import { styles } from "@/src/styles/header/HeaderStyle";
import { Button } from "../atoms/Button";
import { Title } from "../atoms/Title";
import { Link } from "expo-router";

interface Props {
  title: string;
  onBack?: () => void;

  // usuário
  userName?: string;
  userAvatar?: string;

  // ação ao clicar no user (ex: abrir perfil)
  onUserPress?: () => void;
}

export const Header = ({
  title,
  onBack,
  userName,
  userAvatar,
  onUserPress,
}: Props) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        {/* LEFT */}
        <View style={styles.side}>
          {onBack && (
            <Button onPress={onBack} title="Voltar" style={styles.action} />
          )}
        </View>

        {/* CENTER */}
        <View style={styles.center}>
          <Title style={styles.title}>{title}</Title>
        </View>

        {/* RIGHT */}
        <View style={styles.side}>
          <Link href="/signin" asChild style = {styles.link}>
            <TouchableOpacity>
              <Text>Ir para Login</Text>
            </TouchableOpacity>
          </Link>
          <Link href="/signup" asChild style = {styles.link}>
            <TouchableOpacity>
              <Text>Ir para Cadastro</Text>
            </TouchableOpacity>
          </Link>
        </View>
      </View>
    </View>
  );
};
