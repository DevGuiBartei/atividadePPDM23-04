import { StyleSheet } from "react-native";

export const stylesButton = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },

  button: {
    justifyContent: "center",
    alignItems: "center",
     width: 320,
    height: 60,
    borderRadius: 25,
    borderWidth: 0.2,
    borderColor: "#eee",
    
    borderBottomWidth: 8,
    marginVertical: 10, // marginTop e marginBottom
    shadowOffset: { width: 0, height: 3}, // Deslocamento width: direita ou esquerda, heith: cima ou beixo
    shadowOpacity: 0.5, //Transparência
    shadowRadius: 3, // Desfoque da sombra
    elevation: 5, //Sombra no android, e o resto no 
    margin: 30,

  },



  Entrar: {
    borderColor: "#000000ff",
    shadowColor: "#1c5da6"
  },

 
});

