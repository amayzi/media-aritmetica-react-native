import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, Image, ScrollView } from 'react-native';
import CustomButton from './componentes/CustomButton/CustomButton';
import TextInputBox from './componentes/TextInputBox/TextInputBox';
import calcular from './acoes/Media';

export default function App() {
  const [number1, setNumber1] = useState('');
  const [number2, setNumber2] = useState('');
  const [number3, setNumber3] = useState('');
  return (
    <View style={styles.container}>
      <StatusBar style="auto" />
      <ScrollView contentContainerStyle={styles.container} ></ScrollView>

      <Image
        style={styles.logo}
        source={require('./componentes/Images/logo.png')}
      />

      <Text>Open up App.js to start working on your app!</Text>
      <TextInputBox
        value={number1}
        onChangeText={setNumber1}
        placeholder="Digite o primeiro número"
        keyboardType="numeric"
      />
      <TextInputBox
        value={number2}
        onChangeText={setNumber2}
        placeholder="Digite o segundo número"
        keyboardType="numeric"
      />
      <TextInputBox
        value={number3}
        onChangeText={setNumber3}
        placeholder="Digite o terceiro número"
        keyboardType="numeric"
      />
      <CustomButton
        title="Somar"
        onPress={() => calcular(number1, number2, number3)}
        style={styles.button}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 20
  },
  scroll: {
    backgroundColor: '#fff',
  }
});
