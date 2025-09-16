import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TextInput} from 'react-native';


export default function App() {
  return (
    <View style={styles.container}>

      <View style={styles.conteudo}>
          <Text style={styles.title}>Lista de Tarefas</Text>
          <Text style={styles.subTitle}>Adicone suas atividades a lista de tarefas</Text>
        
        <View style={styles.addTarefa}>
          <View style={styles.button}>
            <Text>+</Text>  
          </View>
            <TextInput>Descrição da tarefa</TextInput>
          
        </View>

      </View>


      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#7A4A9E",
  },

  conteudo: {
    margin: 24,
    width: 345,
    height: 777,
    flexShrink: 0
  },

  title: {
    color: "#F2F2F2",
    fontFamily: "Inter",
    fontSize: 24,
    fontStyle: "normal",
    fontWeight: "700",
    lineHeight: 120,
  },
  
  subTitle:{
    color: "#F2F2F2",
    fontFamily: "Inter",
    fontSize: 16,
    fontStyle: "normal",
    fontWeight: "400",
    lineHeight: 120,
  },

  addTarefa:{
    borderTopLeftRadius: 5,
    borderBottomLeftRadius: 5,
    padding: 16,
    width: 345,
    height: 51,
    flexShrink: 0,
    marginBottom: 674,
    backgroundColor: "#F2F2F2",
  },

  imput: {
    width: 270,
    margin: 16,
    fontFamily: "Inter",
    fontSize: 16,
    fontStyle: "normal",
    fontWeight: "400",
    lineHeight: 120,
  },

  button: {
    marginBottom: 674,
    marginTop: 127,
    marginLeft: 294,
    marginRight: 24,
    width: 51,
    height: 51,
    flexShrink: 0,
  }
});
