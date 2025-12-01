import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  ActivityIndicator, 
  StyleSheet, 
  Keyboard,
  Alert
} from 'react-native';

const CepScreen = () => {
  const [cep, setCep] = useState('');
  const [endereco, setEndereco] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const buscarCep = async () => {
    // 1. Limpar estados anteriores
    setEndereco(null);
    setError(null);
    Keyboard.dismiss(); // Esconder teclado

    // 2. Validação básica: remover caracteres não numéricos
    const cleanCep = cep.replace(/\D/g, '');

    if (cleanCep.length !== 8) {
      setError('O CEP deve conter exatamente 8 dígitos.');
      return;
    }

    try {
      setLoading(true);
      
      // 3. Requisição à API (ViaCEP)
      const response = await fetch(`https://viacep.com.br/ws/${cleanCep}/json/`);
      const data = await response.json();

      // 4. Verificação de erro da API (ViaCEP retorna { erro: true } se não achar)
      if (data.erro) {
        setError('CEP não encontrado na base de dados.');
      } else {
        setEndereco(data);
      }

    } catch (err) {
      // 5. Tratamento de erro de rede ou servidor
      setError('Erro ao buscar o CEP. Verifique sua conexão.');
      console.error(err);
    } finally {
      // 6. Finalizar carregamento
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Consultar Endereço</Text>
      <Text style={styles.subtitle}>Digite o CEP para buscar as informações</Text>

      {/* Formulário de Entrada */}
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Ex: 01001000"
          placeholderTextColor="#999"
          keyboardType="numeric"
          maxLength={8}
          value={cep}
          onChangeText={setCep}
        />
        
        <TouchableOpacity 
          style={styles.button} 
          onPress={buscarCep}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFF" />
          ) : (
            <Text style={styles.buttonText}>Buscar</Text>
          )}
        </TouchableOpacity>
      </View>

      {/* Exibição de Erro */}
      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>⚠️ {error}</Text>
        </View>
      )}

      {/* Exibição do Resultado */}
      {endereco && !loading && !error && (
        <View style={styles.resultContainer}>
          <Text style={styles.resultTitle}>Resultado Encontrado:</Text>
          
          <View style={styles.resultItem}>
            <Text style={styles.label}>Logradouro:</Text>
            <Text style={styles.value}>{endereco.logradouro || 'N/A'}</Text>
          </View>

          <View style={styles.resultItem}>
            <Text style={styles.label}>Bairro:</Text>
            <Text style={styles.value}>{endereco.bairro || 'N/A'}</Text>
          </View>

          <View style={styles.resultItem}>
            <Text style={styles.label}>Cidade:</Text>
            <Text style={styles.value}>{endereco.localidade}</Text>
          </View>

          <View style={styles.resultItem}>
            <Text style={styles.label}>Estado:</Text>
            <Text style={styles.value}>{endereco.uf}</Text>
          </View>

          <View style={styles.resultItem}>
            <Text style={styles.label}>DDD:</Text>
            <Text style={styles.value}>{endereco.ddd}</Text>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F5F7FA',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    height: 50,
    backgroundColor: '#FFF',
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
    borderWidth: 1,
    borderColor: '#DDD',
    paddingHorizontal: 15,
    fontSize: 16,
    color: '#333',
  },
  button: {
    width: 100,
    height: 50,
    backgroundColor: '#007AFF',
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  errorContainer: {
    backgroundColor: '#FFEBEE',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    borderLeftWidth: 5,
    borderLeftColor: '#F44336',
  },
  errorText: {
    color: '#D32F2F',
    fontSize: 14,
  },
  resultContainer: {
    backgroundColor: '#FFF',
    borderRadius: 12,
    padding: 20,
    elevation: 3, // Sombra Android
    shadowColor: '#000', // Sombra iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#EEE',
    paddingBottom: 10,
  },
  resultItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  label: {
    fontWeight: '600',
    color: '#555',
    width: '30%',
  },
  value: {
    color: '#333',
    width: '70%',
    textAlign: 'right',
  },
});

export default CepScreen;