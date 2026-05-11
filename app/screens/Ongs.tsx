import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  FlatList, 
  SafeAreaView, 
  StatusBar 
} from 'react-native';


const ONGS_DATA = [
  { id: '1', nome: 'Instituto Patas Livres', cidade: 'São Paulo', emoji: '🏠' },
  { id: '2', nome: 'ONG Amigo Fiel', cidade: 'Campinas', emoji: '🏠' },
  { id: '3', nome: 'Abrigo Esperança', cidade: 'Rio de Janeiro', emoji: '🏠' },
  { id: '4', nome: 'Resgate Animal', cidade: 'Belo Horizonte', emoji: '🏠' },
  { id: '5', nome: 'Coração de Bicho', cidade: 'Curitiba', emoji: '🏠' },
];

export default function Ongs() {


  const renderOng = ({ item }: { item: typeof ONGS_DATA[0] }) => (
    <View style={styles.ongCard}>
      <View style={styles.iconCircle}>
        <Text style={styles.emoji}>{item.emoji}</Text>
      </View>
      <View style={styles.info}>
        <Text style={styles.nome}>{item.nome}</Text>
        <Text style={styles.cidade}>📍 {item.cidade}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>ONGs Parceiras</Text>
      </View>

      <FlatList
        data={ONGS_DATA}
        keyExtractor={(item) => item.id}
        renderItem={renderOng}
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#34495e',
  },
  header: {
    padding: 30,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ecf0f1',
  },
  list: {
    padding: 20,
  },
  ongCard: {
    backgroundColor: '#2c3e50',
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    marginBottom: 15,
    borderRadius: 50, 
    borderColor: '#1abc9c',
  },
  iconCircle: {
    backgroundColor: '#1abc9c',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emoji: {
    fontSize: 24,
  },
  info: {
    marginLeft: 20,
  },
  nome: {
    color: '#ecf0f1',
    fontSize: 18,
    fontWeight: 'bold',
  },
  cidade: {
    color: '#bdc3c7',
    fontSize: 14,
    marginTop: 2,
  },
});