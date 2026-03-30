import { View, Text, StyleSheet, Image, Button, Alert, ScrollView } from "react-native";
import { useState } from "react";

export default function Produtos(){

  const [qtd,setQtd] = useState(1);

  function adicionar(){
    Alert.alert("Carrinho","Produto adicionado ao carrinho");
  }

  
  return(
    <View style={styles.container}>

      <Text style={styles.titulo}>Nossos Produtos</Text>

    <ScrollView>

      <View style={styles.produto}>
        <Image
          source={require('../../../assets/shopping.webp')}
          style={styles.img}/>
        <Text>Lip Oil</Text>
        <Text>Valor: R$ 170,00</Text>
        <Text>PIX: R$ 150,00</Text>

{/*  Botão que simula adicionar o produto ao carrinho
   Ao clicar, ele chama a função "adicionar"
   que exibe uma mensagem na tela usando Alert  */}
        <Text>Quantidade: {qtd}</Text>
        <Button title="+" onPress={()=>setQtd(qtd+1)} />

        <Button title="Adicionar ao carrinho" onPress={adicionar}/>
      </View>

      <View style={styles.produto}>
        <Image
          source={require('../../../assets/shopping (3).webp')}
          style={styles.img}/>
        <Text>Blush</Text>
        <Text>Valor: R$ 80,00</Text>
        <Text>PIX: R$ 69,90</Text>

        <Text>Quantidade: {qtd}</Text>
        <Button title="+" onPress={()=>setQtd(qtd+1)} />

        <Button title="Adicionar ao carrinho" onPress={adicionar}/>
      </View>

      <View style={styles.produto}>
         <Image
          source={require('../../../assets/shopping (1).webp')}
          style={styles.img}/>
        <Text>Perfume R.E.M</Text>
        <Text>Valor: R$ 550,00</Text>
        <Text>PIX: R$ 499,99</Text>

        <Text>Quantidade: {qtd}</Text>
        <Button title="+" onPress={()=>setQtd(qtd+1)} />

        <Button title="Adicionar ao carrinho" onPress={adicionar}/>
      </View>

      <View style={styles.produto}>
         <Image
          source={require('../../../assets/shopping (4).webp')}
          style={styles.img}/>
        <Text>Corretivo</Text>
        <Text>Valor: R$ 110,00</Text>
        <Text>PIX: R$ 99,99</Text>

        <Text>Quantidade: {qtd}</Text>
        <Button title="+" onPress={()=>setQtd(qtd+1)} />

        <Button title="Adicionar ao carrinho" onPress={adicionar}/>
      </View>


      <View style={styles.produto}>
         <Image
          source={require('../../../assets/shopping (2).webp')}
          style={styles.img}/>
        <Text>Paleta de Sombras</Text>
        <Text>Valor: R$ 125,99</Text>
        <Text>PIX: R$ 100,00</Text>

        <Text>Quantidade: {qtd}</Text>
        <Button title="+" onPress={()=>setQtd(qtd+1)} />

        <Button title="Adicionar ao carrinho" onPress={adicionar}/>
      </View>
        </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({

  container:{
    flex:1,
    padding:20,
    backgroundColor:"#fff"
  },

  titulo:{
    fontSize:24,
    fontWeight:"bold",
    marginBottom:15,
    color:"#d63384"
  },

  produto:{
    borderWidth:1,
    borderColor:"#ddd",
    padding:10,
    marginBottom:10,
    borderRadius:10
  },

  img:{
    width:60,
    height:60
  }

})
