import { View } from "react-native";

export const MainLayout = ({ children }: any) => {
  return <View style={{ flex: 1, padding: 20 }}>{children}</View>;
};
