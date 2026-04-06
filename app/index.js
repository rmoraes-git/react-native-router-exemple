import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { router } from "expo-router";

export default  function Menu(){

  function telaProdutos(){
      router.push("/produtos")
  }

  return(
    <View>
      <Text style={styles.titulo}>Menu do Sistema</Text>
      
      <TouchableOpacity 
      style={styles.card} 
      onPress={telaProdutos}
      >

        <Text style={styles.titulo}>Produtos</Text>

      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => router.push("oioio")}
      >
        <Text style={styles.textoBotao}>Voltar</Text>
      </TouchableOpacity>
    </View>
  )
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
    // Adicionei um alinhamento para o texto do card
    alignItems: "center", 
  },
  nome: {
    fontSize: 20,
    fontWeight: "bold",
  },
});
