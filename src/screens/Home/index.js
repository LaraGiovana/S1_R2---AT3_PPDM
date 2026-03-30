import { View, Text, Button, StyleSheet, Image } from "react-native";

export default function Home({ navigation }) {
  return (
    <View style={styles.container}>

      <Image
        source={{ uri: "" }}
        style={styles.logo}
      />

      <Text style={styles.titulo}>TechStore</Text>

      <Text style={styles.descricao}>
        Somos uma empresa fictícia especializada em tecnologia, oferecendo
        produtos modernos com os melhores preços do mercado.
      </Text>

      <Button
        title="Ver Produtos"
        onPress={() => navigation.navigate("Produtos")}
      />

      <Button
        title="Contato"
        onPress={() => navigation.navigate("Contato")}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20
  },

  logo: {
    width: 120,
    height: 120,
    marginBottom: 20
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold"
  },

  descricao: {
    textAlign: "center",
    marginVertical: 20,
    fontSize: 16
  }
});