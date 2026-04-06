import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ title: "Home" }}
      />

      <Stack.Screen
        name="produtos/index"
        options={{ title: "Produtos" }}
      />

      <Stack.Screen
        name="produtos/detalhes"
        options={{ title: "Detalhes do Produto" }}
      />

      <Stack.Screen
        name="+not-found"
        options={{ title: "Ops.." }}
      />


      
    </Stack>
  );
}