import { useState } from 'react';
import { TextInput, View, Button, Text, ActivityIndicator } from 'react-native';
import axios from "axios"

export default function App() {
  const [cep, setCep] = useState('');

  const [endereco, setEndereco] = useState(null);
  const [carregando, setCarregando] = useState(false);

  async function buscarCep() {
    setCarregando(true)
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const data = await response.json();
    setEndereco(data);
    setCarregando(false)
  }
    async function buscarCepAxios() {
      setCarregando(true)
    const response = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);
    setEndereco(response.data);
    setCarregando(false)
  }

  return (
    <View
      style={{
        height: '100%',
        alignItems: 'center',
        paddingHorizontal: 50,
        paddingVertical: 72,
        padding: 20,
        backgroundColor: '#d8d4d4',
        
      }}>

      <View style={{

         padding: 10,
          marginBottom: 10,
          fontSize: 22,
          display: 'flex', 
          height: '60px'
        
      }}>
         Vamos Verificar o seu CEP
      </View>

      <TextInput
    
        placeholder="Digite seu CEP"
        value={cep}
        onChangeText={setCep}
        keyboardType="numeric"
        style={{
          borderRadius: 10,
          borderWidth: 1,
          width: '100%',
          fontSize: 12,
          padding: 10,
          marginBottom: 10,
          backgroundColor: '#d8d4d4',
          fontWeight: '700',
          height: '50px'
          
        }}
      />
      {carregando && <ActivityIndicator/>}


      {endereco && carregando === false && (
        <View>
          <Text> {endereco.logradouro} </Text>
          <Text> {endereco.localidade} </Text>
          <Text> rua </Text>
        </View>
      )}

      <Button title="Buscar o cep" onPress={buscarCep} />

    </View>
  );
}
