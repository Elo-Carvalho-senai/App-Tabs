export type RootStackParamList = {
  // Rota da tela inicial (index.tsx)
  index: undefined; 

  // Rota das abas (Pasta (tabs))
  "(tabs)": { usuario: string }; 

  // Rota de Detalhes atualizada para o caminho do arquivo e novos params
  "screen/Detalhes": { 
    id: string; 
    nome: string; 
    especie: string; 
    idade: string; 
    emoji: string; 
    cidade: string; 
    cor: string; 
  }; 

  // Nova rota para o desafio das ONGs
  "screen/ongs": undefined; 
};

export type TabParamList = {
  Explorar: { usuario: string }; 
  Favoritos: { usuario: string };
  Perfil: { usuario: string }; 
};