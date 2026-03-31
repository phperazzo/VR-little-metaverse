# Mini Metaverse: Real-to-Virtual Mapping

Aplicacao web que conecta visao computacional em tempo real com um ambiente 3D VR.

No modo Student View, a camera detecta o rosto e envia coordenadas continuamente via WebSocket.
No modo Professor View, esses dados sao convertidos em posicoes 3D para renderizar avatares em uma cena A-Frame.

## Visao Geral

Este projeto demonstra um fluxo completo de mapeamento Real -> Virtual:

- Captura de video no navegador
- Deteccao facial com face-api
- Sincronizacao em tempo real com Socket.IO
- Visualizacao dos participantes em ambiente VR

## Tecnologias

- React + TypeScript
- Vite
- Express
- Socket.IO (server + client)
- A-Frame
- @vladmandic/face-api

## Como Rodar Localmente

Pre-requisitos:

- Node.js 20+ (recomendado)
- npm
- Permissao de camera no navegador

Passos:

1. Instale as dependencias:

   npm install

2. Inicie o servidor de desenvolvimento:

   npm run dev

3. Abra no navegador:

   http://localhost:3000

## Scripts Disponiveis

- npm run dev: sobe servidor Express com Vite em middleware e Socket.IO
- npm run build: gera build de producao com Vite
- npm run preview: serve o build para validacao
- npm run clean: remove a pasta dist
- npm run lint: executa checagem de tipos com TypeScript

## Fluxo da Aplicacao

1. Na tela inicial, o usuario escolhe entre:
   - Student View
   - Professor View
2. Student View:
   - entra no socket como estudante
   - carrega modelos de deteccao facial
   - captura camera e detecta rosto periodicamente
   - envia x, y e size para o servidor
3. Professor View:
   - entra no socket como professor
   - recebe lista de participantes ativos
   - atualiza avatares em tempo real na cena VR

## Estrutura Principal

- src/App.tsx: fluxo da tela inicial e selecao de papeis
- src/components/FaceTracker.tsx: captura da camera, deteccao facial e envio via socket
- src/components/VRScene.tsx: cena A-Frame e renderizacao dos participantes
- src/lib/faceApi.ts: carregamento de modelos e funcao de deteccao
- server.ts: servidor Express + Socket.IO e gerenciamento de participantes

## Observacoes

- A aplicacao depende de acesso a camera no navegador.
- Em dispositivos com menor desempenho, reduzir a taxa de deteccao pode melhorar fluidez.
- Para producao, execute build e rode com NODE_ENV=production para servir arquivos estaticos.
