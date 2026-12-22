# Rick and Morty Dashboard

**Aluno:** Pedro Victor Lins Ramos
**Matrícula:** 01890623

## Descrição e objetivo
Aplicação frontend para consultar personagens e episódios da série Rick and Morty, com busca, filtros e paginação.

## Tecnologias
JavaScript (JSX), React 18.3.1, React DOM 18.3.1, Vite 6.3.5, @vitejs/plugin-react 4.5.0 e CSS puro.

## Requisitos
- Windows 10/11, Linux ou macOS
- Git
- Node.js 20 ou superior (recomendado: 22 LTS), que já inclui o npm 10
- Conexão com a internet (para instalar as dependências e consultar a API)

## Como executar
```bash
git clone https://github.com/[SEU_USUARIO]/dashboardRickAndMorty.git
cd dashboardRickAndMorty
npm install
npm run dev
```
Abra http://localhost:5173 no navegador. Se a porta 5173 estiver ocupada, use o endereço mostrado no terminal. Para encerrar, pressione Ctrl+C.

## API utilizada
Rick and Morty API. É necessário ter internet e acesso a ela.
- Documentação: https://rickandmortyapi.com/documentation
- Personagens: https://rickandmortyapi.com/api/character (parâmetros `name`, `status`, `gender`, `page`)
- Episódios: https://rickandmortyapi.com/api/episode (parâmetros `name`, `episode`, `page`)

## Licença
MIT (ver arquivo LICENSE).
