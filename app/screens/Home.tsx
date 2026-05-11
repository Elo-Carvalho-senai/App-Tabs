import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { useRouter } from 'expo-router'; 

interface Pet {
  id: string;
  nome: string;
  especie: string;
  idade: string;
  cor: string;
  emoji: string;
  cidade: string; 
}

const PETS: Pet[] = [
  { id: '1', nome: 'Bobi', especie: 'Cachorro', idade: '2 anos', cor: '#FFE8CC', emoji: '🐶', cidade: 'São Paulo, SP' },
  { id: '2', nome: 'Mel', especie: 'Gato', idade: '1 ano', cor: '#E8F4E8', emoji: '🐱', cidade: 'Campinas, SP' },
  { id: '3', nome: 'Rex', especie: 'Cachorro', idade: '4 anos', cor: '#EDE8FF', emoji: '🦮', cidade: 'Santos, SP' },
  { id: '4', nome: 'Nina', especie: 'Coelha', idade: '8 meses', cor: '#FFE8F0', emoji: '🐰', cidade: 'São Paulo, SP' },
  { id: '5', nome: 'Thor', especie: 'Cachorro', idade: '3 anos', cor: '#FFF3E0', emoji: '🐕', cidade: 'Guarulhos, SP' },
];

export default function Home() {
  const router = useRouter(); 

  const renderPetCard = ({ item }: { item: Pet }) => (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: item.cor }]}
      onPress={() => router.push({
        pathname: "/screens/Detalhes", 
        params: { 
          id: item.id, 
          nome: item.nome,
          especie: item.especie,
          idade: item.idade,
          emoji: item.emoji,
          cor: item.cor,
          cidade: item.cidade
        }
      })}
    >
      <Text style={styles.cardEmoji}>{item.emoji}</Text>
      <View style={styles.cardInfo}>
        <Text style={styles.cardNome}>{item.nome}</Text>
        <Text style={styles.cardSub}>{item.especie} • {item.idade}</Text>
        {/* EXIBIÇÃO DA CIDADE ABAIXO DA IDADE */}
        <Text style={styles.cardCidade}>📍 {item.cidade}</Text>
      </View>
      <Text style={styles.arrow}>→</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      <View style={styles.header}>
        <Text style={styles.title}>Vitrine Dinâmica 🐾</Text>
        <Text style={styles.subtitle}>Encontre seu novo melhor amigo</Text>
      </View>

      <FlatList
        data={PETS}
        keyExtractor={(item) => item.id}
        renderItem={renderPetCard}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDF6EE',
  },
  header: {
    padding: 20,
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#3D2314',
  },
  subtitle: {
    fontSize: 16,
    color: '#7A5A4A',
    marginTop: 4,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 20,
    marginBottom: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
  },
  cardEmoji: {
    fontSize: 40,
    marginRight: 16,
  },
  cardInfo: {
    flex: 1,
  },
  cardNome: {
    fontSize: 20,
    fontWeight: '700',
    color: '#3D2314',
  },
  cardSub: {
    fontSize: 14,
    color: '#5A3A2A',
    opacity: 0.8,
  },
  cardCidade: {
    fontSize: 12,
    color: '#7A5A4A',
    marginTop: 2,
    fontWeight: '500',
  },
  arrow: {
    fontSize: 20,
    color: '#3D2314',
    fontWeight: 'bold',
    opacity: 0.3,
  },
});
