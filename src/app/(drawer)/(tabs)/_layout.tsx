import { Tabs } from 'expo-router';
export default function TabLayout() {
return (
<Tabs>
<Tabs.Screen name="index" options={{ title: 'Home', headerShown: false }} />
<Tabs.Screen name="about" options={{ title: 'About',headerShown: false }} />
<Tabs.Screen name="signin" options={{ title: 'Signin',headerShown: false }} />
<Tabs.Screen name="signup" options={{ title: 'Signup',headerShown: false }} />
</Tabs>
);
}