# 🎮 Pokédex

Uma aplicação web moderna e interativa que exibe informações sobre Pokémons utilizando a [PokéAPI](https://pokeapi.co/).

## 📋 Descrição

Este projeto é uma Pokédex digital que consome dados da PokéAPI para mostrar uma lista de Pokémons com suas informações básicas incluindo:
- Número de identificação
- Nome
- Imagem oficial
- Tipos (primário e secundário)

## 🎨 Recursos

- Interface limpa e responsiva
- Consumo de dados em tempo real da PokéAPI
- Design moderno com Google Fonts (Roboto)
- Normalização de CSS para compatibilidade cross-browser
- Estrutura modularizada de código JavaScript

## 🛠️ Tecnologias Utilizadas

- **HTML5** - Estrutura da página
- **CSS3** - Estilização e layout responsivo
- **JavaScript (ES6+)** - Lógica da aplicação
- **PokéAPI** - API REST para dados dos Pokémons
- **Normalize.css** - Normalização de estilos padrão dos navegadores
- **Google Fonts** - Tipografia (Roboto)

## 📁 Estrutura do Projeto

```
pokedex/
├── index.html              # Arquivo HTML principal
├── README.md              # Este arquivo
└── assets/
    ├── css/
    │   ├── global.css     # Estilos globais
    │   └── pokedex.css    # Estilos específicos da Pokédex
    └── js/
        ├── pokeAPI.js     # Integração com a PokéAPI
        └── main.js        # Lógica principal da aplicação
```

## 🚀 Como Usar

1. **Clone o repositório**
   ```bash
   git clone https://github.com/Dorstkaue/pokedex.git
   cd pokedex
   ```

2. **Abra o arquivo no navegador**
   - Abra o arquivo `index.html` em seu navegador preferido
   - Ou use um servidor local (recomendado):
     ```bash
     # Com Python 3
     python -m http.server 8000
     
     # Com Node.js (com http-server instalado)
     http-server
     ```

3. **Acesse a aplicação**
   - Se usar servidor local: `http://localhost:8000`

## 📝 API Reference

O projeto utiliza a [PokéAPI](https://pokeapi.co/docs/v2) com os seguintes endpoints:

- `GET /pokemon?offset=0&limit=10` - Obtém lista de Pokémons com paginação
- `GET /pokemon/{id}` - Obtém detalhes completos de um Pokémon específico

## 💡 Funcionalidades Implementadas

- ✅ Listagem de Pokémons
- ✅ Consumo de dados via API REST
- ✅ Exibição de imagens dos Pokémons
- ✅ Classificação por tipos
- ✅ Interface responsiva

## 🔄 Fluxo da Aplicação

1. `pokeAPI.js` define os métodos para comunicação com a API
2. `main.js` consome esses métodos e processa os dados
3. Os Pokémons são convertidos em elementos HTML
4. A página exibe a lista formatada com estilos do CSS

## 📧 Contato

- GitHub: [Dorstkaue](https://github.com/Dorstkaue)

## 📄 Licença

Este projeto é de uso livre e educacional.

---

Desenvolvido com ❤️ por Kaue