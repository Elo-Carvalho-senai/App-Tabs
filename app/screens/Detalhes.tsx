import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  ScrollView,
  StatusBar,
  Dimensions,
  Alert,
} from 'react-native';
// Remova as importações de tipos do Native Stack
import { useLocalSearchParams, useNavigation } from 'expo-router'; 

const { width } = Dimensions.get('window');

// ===== BANCO DE DADOS MOCKADO =====
const PETS_DATA: Record<string, any> = {
  '1': {
    nome: 'Bobi', especie: 'Cachorro', idade: '2 anos', porte: 'Médio',
    cidade: 'São Paulo, SP', cor: '#FFE8CC', emoji: '🐶',
    tags: ['Brincalhão', 'Vacinado', 'Castrado'],
    descricao: 'Bobi é um cachorro jovem e cheio de energia que adora correr e brincar no parque.',
    peso: '12 kg', saude: ['Vacinado em dia', 'Castrado', 'Vermifugado'],
  },
  '2': {
    nome: 'Mel', especie: 'Gato', idade: '1 ano', porte: 'Pequeno',
    cidade: 'Campinas, SP', cor: '#E8F4E8', emoji: '🐱',
    tags: ['Tranquilo', 'Vacinado', 'Indoor'],
    descricao: 'Mel é uma gatinha delicada e carinhosa que ama colos e ambientes tranquilos.',
    peso: '3,5 kg', saude: ['Vacinada em dia', 'Castrada', 'Saudável'],
  },
  '3': {
    nome: 'Rex', especie: 'Cachorro', idade: '4 anos', porte: 'Grande',
    cidade: 'Santos, SP', cor: '#EDE8FF', emoji: '🦮',
    tags: ['Protetor', 'Adestrado', 'Castrado'],
    descricao: 'Rex é um cachorro leal, inteligente e já adestrado. Responde a comandos básicos.',
    peso: '28 kg', saude: ['Vacinado em dia', 'Castrado', 'Adestrado'],
  },
  '4': {
    nome: 'Nina', especie: 'Coelha', idade: '8 meses', porte: 'Pequeno',
    cidade: 'São Paulo, SP', cor: '#FFE8F0', emoji: '🐰',
    tags: ['Delicada', 'Vacinada', 'Sociável'],
    descricao: 'Nina é uma coelhinha cheia de personalidade e energia! Adora brincar e pular.',
    peso: '1,8 kg', saude: ['Vacinada', 'Vermifugada', 'Saudável'],
  },
  '5': {
    nome: 'Thor', especie: 'Cachorro', idade: '3 anos', porte: 'Grande',
    cidade: 'Guarulhos, SP', cor: '#FFF3E0', emoji: '🐕',
    tags: ['Energético', 'Vacinado', 'Ativa'],
    descricao: 'Thor é um cachorro extremamente energético que precisa de muito exercício diário.',
    peso: '32 kg', saude: ['Vacinado em dia', 'Vermifugado', 'Saudável'],
  },
};

export default function Detalhes() {
  // Use o Hook do Expo Router para pegar os parâmetros da URL/Navegação
  const { id, nome: nomeParam } = useLocalSearchParams();
  const navigation = useNavigation();
  
  // Garante que o ID seja uma string
  const petId = String(id);
  
  // Busca os dados completos usando o ID recebido
  const pet = PETS_DATA[petId] || { nome: nomeParam, cor: '#FFE8CC', emoji: '🐾', tags: [], saude: [] };

  // Animações
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const [favorito, setFavorito] = useState(false);

  useEffect(() => {
    // Atualiza o título da barra superior dinamicamente
    navigation.setOptions({ title: pet.nome });

    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, tension: 50, useNativeDriver: true }),
    ]).start();
  }, [pet.nome]);

  const handleAdotar = () => {
    Alert.alert('🐾 Sucesso!', `Obrigado pelo interesse em adotar ${pet.nome}!`);
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" />
      <ScrollView showsVerticalScrollIndicator={false}>
        
        <Animated.View style={[styles.hero, { backgroundColor: pet.cor, opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          <View style={styles.bigEmojiCircle}>
            <Text style={styles.bigEmoji}>{pet.emoji}</Text>
          </View>
          <Text style={styles.petNome}>{pet.nome}</Text>
          <Text style={styles.petSub}>{pet.especie} • {pet.idade}</Text>
          
          <View style={styles.tagsRow}>
            {pet.tags?.map((tag: string, i: number) => (
              <View key={i} style={styles.tag}><Text style={styles.tagText}>{tag}</Text></View>
            ))}
          </View>

          <TouchableOpacity style={styles.favBtn} onPress={() => setFavorito(!favorito)}>
            <Text style={{fontSize: 22}}>{favorito ? '❤️' : '🤍'}</Text>
          </TouchableOpacity>
        </Animated.View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sobre {pet.nome}</Text>
          <Text style={styles.descText}>{pet.descricao}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Saúde & Cuidados</Text>
          <View style={styles.saudeGrid}>
            {pet.saude?.map((item: string, i: number) => (
              <Text key={i} style={styles.saudeText}>✅ {item}</Text>
            ))}
          </View>
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity style={styles.btnAdotar} onPress={handleAdotar}>
          <Text style={styles.btnAdotarText}>Quero adotar o {pet.nome} 🐾</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ... (Mantenha seus estilos iguais)
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#FDF6EE' },
  hero: { margin: 20, borderRadius: 28, padding: 30, alignItems: 'center', position: 'relative' },
  bigEmojiCircle: { width: 100, height: 100, borderRadius: 50, backgroundColor: 'rgba(255,255,255,0.6)', justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
  bigEmoji: { fontSize: 50 },
  petNome: { fontSize: 32, fontWeight: '800', color: '#3D2314' },
  petSub: { fontSize: 16, color: '#7A5A4A', marginTop: 4 },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 15, justifyContent: 'center' },
  tag: { backgroundColor: 'rgba(61,35,20,0.1)', borderRadius: 10, paddingHorizontal: 12, paddingVertical: 5 },
  tagText: { fontSize: 12, fontWeight: '600', color: '#3D2314' },
  favBtn: { position: 'absolute', top: 20, right: 20, width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.7)', justifyContent: 'center', alignItems: 'center' },
  section: { paddingHorizontal: 20, marginTop: 25 },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: '#3D2314', marginBottom: 10 },
  descText: { fontSize: 15, color: '#6B4C3B', lineHeight: 22, backgroundColor: '#FFF', borderRadius: 16, padding: 15 },
  saudeGrid: { backgroundColor: '#FFF', borderRadius: 16, padding: 15, gap: 8 },
  saudeText: { fontSize: 14, color: '#5A3A2A', fontWeight: '500' },
  bottomBar: { position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: '#FDF6EE', padding: 20, borderTopWidth: 1, borderTopColor: '#EDE0D4' },
  btnAdotar: { backgroundColor: '#E8A87C', borderRadius: 16, height: 56, justifyContent: 'center', alignItems: 'center' },
  btnAdotarText: { fontSize: 16, fontWeight: '800', color: '#FFF' },
});