import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false, // Esconde por padrão para Login e Tabs
        headerTitleStyle: { fontWeight: "bold" },
      }}
    >
      {/* 1. Tela Inicial/Login */}
      <Stack.Screen name="index" />

      {/* 2. Navegação Principal (Abas) */}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

      {/* 3. Tela de Detalhes dos Bichos */}
      <Stack.Screen
        name="screen/Detalhes" // Deve ser igual ao arquivo app/screen/Detalhes.tsx
        options={{
          headerShown: true,
          title: "Detalhes do Pet",
          headerTintColor: "#3D2314", // Marrom do tema PetAdopt
          headerStyle: { backgroundColor: "#FDF6EE" }, // Bege do tema
          headerBackTitle: "Voltar",
        }}
      />

      {/* 4. Tela do Desafio de ONGs */}
      <Stack.Screen
        name="screen/ongs" // Deve ser igual ao arquivo app/screen/ongs.tsx
        options={{
          headerShown: true,
          title: "ONGs Parceiras",
          headerTintColor: "#ffffff", // Branco para o Dark Mode
          headerStyle: { backgroundColor: "#34495e" }, // Azul escuro das ONGs
          headerBackTitle: "Voltar",
        }}
      />
    </Stack>
  );
}