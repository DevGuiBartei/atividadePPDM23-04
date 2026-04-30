import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, ImageBackground, TextInput, TouchableHighlight, Image} from 'react-native';
import back from "./src/image/papel-de-parede-do-iphone-abstrato-fundo-telefone-celular-para-313413885.webp"
import { stylesButton } from "./src/styles/stylesButton.js"


export default function App() {

  const [email, setEmail] = useState("")
  const [senha, setSenha] = useState("")


  const comparando = () => {
   if(email === "admin" && senha === "1234") {
    alert("Email e senha corretos!")
   } else {
    alert("Email ou senha incorretos")
   }

  }

  return (
    <View style={styles.container}>


      <ImageBackground source={back}
        style={{ width: "100%", flex: 1, alignItems: "center", justifyContent: "center", backgroundColor: '#000000'}}>

        <Text style={styles.texto}>SEJA BEM VINDO!</Text>

      </ImageBackground>




      <View style={styles.low}>


        <TextInput style={styles.InputOne} placeholder='Digite o seu email: ' value={email} onChangeText={(value) => setEmail(value)}  />
        <TextInput style={styles.InputTwo} placeholder='Digite a sua senha: ' value={senha} onChangeText={(value) => setSenha(value)} />


        <TouchableHighlight style={[stylesButton.button, stylesButton.Entrar]} underlayColor="red"  onPress={comparando}>
          <Text>Entrar</Text>
        </TouchableHighlight>

      </View>

      



      

      <StatusBar style="auto" />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fffcfcff',
  },


  low: {
    flex: 1,
    backgroundColor: "#828282",
    padding: 20,
    borderTopRightRadius: 40,
    borderTopLeftRadius: 40

  },

  texto: {
     fontSize: 45,
    textAlign: "center",
    fontWeight: "bold",
    color: "#fff"

  },

  InputOne: {
    justifyContent: "center",
    alignItems: "center",
    width: 320,
    height: 60,
    borderRadius: 25,
    borderWidth: 0.2,
    marginVertical: 10,
    shadowOffset: { width: 0, height: 3 },
    fontSize: 25,
    margin: 30
  },


  InputTwo: {
    justifyContent: "center",
    alignItems: "center",
    width: 320,
    height: 60,
    borderRadius: 25,
    borderWidth: 0.2,
    marginVertical: 10,
    shadowOffset: { width: 0, height: 3 },
    fontSize: 25,
    margin: 30
  },

 



});

