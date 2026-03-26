# Micro Game - Endless Runner 3D

Um jogo endless runner 3D lateral desenvolvido com React + Three.js (React Three Fiber).

## 🎮 Conceito do Jogo

Jogo estilo endless runner lateral com câmera fixa, onde o personagem avança por blocos que se movem. O jogo é proceduralmente infinito.

## 🎥 Câmera

- Câmera fixa em visão lateral
- Levemente inclinada para sensação 3D
- Personagem sempre centralizado

## 🧍 Personagem

- Personagem com espada
- Sempre virado para a direita
- Animações básicas: Idle, Andar, Ataque, Pulo

## 🧱 Mecânica dos Blocos

- Blocos vêm da direita para esquerda
- Apenas 10 blocos visíveis por vez
- Geração procedural infinita

## 🎮 Controles

- **Espaço**: Avança 1 bloco (+1 ponto)
- **Seta ↓**: Ataca com espada
- **Seta ↑**: Pula 2 blocos (+2 pontos)

## ⚠️ Obstáculos

- **Monstro (vermelho)**: Precisa atacar (↓) antes de avançar com espaço
- **Bloco quebrado (amarelo)**: Precisa pular (↑) para pular 2 blocos
- **Bloco vazio (verde)**: Apenas avançar

## 🧮 Pontuação

Cada avanço ou pulo incrementa a pontuação.

## 🛠️ Como Jogar

1. Instale as dependências: `npm install`
2. Execute o jogo: `npm run dev`
3. Abra http://localhost:5174
4. Use as teclas para jogar

## 🏗️ Estrutura Técnica

- **React** + **React Three Fiber** para renderização 3D
- **Zustand** para gerenciamento de estado
- Componentes separados: Game, Player, Block, Obstacle, UI
- Geração procedural de blocos
- Sistema de colisão simples

## 📁 Arquivos Principais

- `src/store.ts`: Estado global do jogo
- `src/components/Game.tsx`: Componente principal
- `src/components/Player.tsx`: Personagem
- `src/components/Block.tsx`: Blocos
- `src/components/UI.tsx`: Interface (score, game over)
  import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
globalIgnores(['dist']),
{
files: ['**/*.{ts,tsx}'],
extends: [
// Other configs...
// Enable lint rules for React
reactX.configs['recommended-typescript'],
// Enable lint rules for React DOM
reactDom.configs.recommended,
],
languageOptions: {
parserOptions: {
project: ['./tsconfig.node.json', './tsconfig.app.json'],
tsconfigRootDir: import.meta.dirname,
},
// other options...
},
},
])

```

```
