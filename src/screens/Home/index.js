import { View, Text, StyleSheet, Image, Button } from "react-native";

export default function Home({ navigation }) {
  return (
    <View style={styles.container}>

      <Image
        source={require('../../../assets/download (1).png')}
        style={styles.logo}
      />

      <Text style={styles.titulo}>R.E.M beauty</Text>

      <Text style={styles.descricao}>
        A R.E.M cosmetics é uma empresa dedicada à beleza e ao bem-estar de todos os nossos clientes.
        Trabalhamos com produtos de alta qualidade para cuidados com a pele,
        maquiagem e perfumes.
      </Text>

      <View style={styles.botoes}>
        <Button
          title="Ver Produtos"
          onPress={() => navigation.navigate("Produtos")}
        />

        <Button
          title="Contato"
          onPress={() => navigation.navigate("Contato")}
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    alignItems:"center",
    justifyContent:"center",
    padding:20,
    backgroundColor:"#fff0f6"
  },

  logo:{
    width:150,
    height:150,
    marginBottom:15
  },

  titulo:{
    fontSize:26,
    fontWeight:"bold",
    color:"#d63384"
  },

  descricao:{
    textAlign:"center",
    marginVertical:20,
    fontSize:16
  },

  botoes:{
    width:"80%",
    gap:10
  }
});