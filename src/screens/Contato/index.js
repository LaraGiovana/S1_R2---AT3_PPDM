import { View, Text, StyleSheet } from "react-native";

export default function Contato(){
  return(
    <View style={styles.container}>

      <Text style={styles.titulo}>Contato</Text>

      <Text>Telefone: (19) 1234-5678</Text>
      <Text> WhatsApp: (19) 1234-5678 </Text>
      <Text> Endereço: Av. dos pioneiros - Sumaré, São Paulo</Text>
      <Text>CNPJ: 12.345.678/0001-90</Text>
      <Text> Email: contato@REMcosmetics.com</Text>

    </View>
  )
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    padding:20,
    justifyContent:"center"
  },

  titulo:{
    fontSize:26,
    fontWeight:"bold",
    marginBottom:20,
    color:"#d63384"
  }

})