import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";

export default function Produtos() {
  const produtos = [
    { id: 1, nome: "Notebook", preco: "R$ 3.500,00" },
    { id: 2, nome: "Mouse", preco: "R$ 80,00" },
    { id: 3, nome: "Teclado", preco: "R$ 150,00" },
  ];
  function abrirDetalhes(produto) {

    router.push({
      pathname: "/produtos/detalhes",
      params: { id: produto.id }
    });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Lista de Produtos</Text>

      {produtos.map((produto) => (
        <TouchableOpacity
          key={produto.id}
          style={styles.card}
          onPress={() => abrirDetalhes(produto)}
        >
          <Text style={styles.nome}>{produto.nome}</Text>
          <Text style={styles.info}>ID: {produto.id}</Text>
          <Text style={styles.info}>Preço: {produto.preco}</Text>
        </TouchableOpacity>
      ))}
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
    justifyContent: "center",
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 25,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 2,
  },
  nome: {
    fontSize: 20,
    fontWeight: "bold",
  },
  info: {
    fontSize: 16,
    marginTop: 5,
    color: "#555",
  },
});