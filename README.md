# LeitorRFID

Aplicação de vitrine interativa com leitor RFID: o cliente aproxima uma peça de
roupa (com etiqueta RFID) do leitor e a tela exibe um vídeo do look e os
produtos que o compõem (foto, nome, preço, descrição, material, cor e
detalhes).

O projeto é composto por duas partes:

1. **`leitor.py`** — ponte entre o hardware (leitor RFID ThingMagic) e a
   aplicação web. Lê o EPC da etiqueta e grava em `www/assets/epc.txt`.
2. **`www/`** — front-end em [Framework7](https://framework7.io) v5 (HTML, CSS
   e JavaScript puros, sem bundler). Consulta o `epc.txt` periodicamente e,
   quando reconhece um EPC cadastrado, abre a tela do look.

## Como funciona

```
┌──────────────────┐   RFID UHF (GEN2)   ┌──────────────────┐
│  Etiqueta da peça│ ──────────────────► │  Leitor ThingMagic│
└──────────────────┘                     └────────┬─────────┘
                                                  │ serial (/dev/virtualcom1)
                                                  ▼
                                         ┌──────────────────┐
                                         │    leitor.py     │  a cada 3 s
                                         └────────┬─────────┘
                                                  │ grava
                                                  ▼
                                    www/assets/epc.txt
                                    {"epc":"[b'4380...']"}
                                                  │
                                                  │ polling HTTP a cada 1 s
                                                  ▼
                                    ┌──────────────────────────┐
                                    │  App Framework7 (www/)   │
                                    │  app.js → abreProdutos() │
                                    └────────────┬─────────────┘
                                                 │ EPC conhecido?
                                                 ▼
                                    ┌──────────────────────────┐
                                    │ /about/ (about.html)     │
                                    │ vídeo do look + produtos │
                                    └──────────────────────────┘
```

Fluxo detalhado:

1. `leitor.py` lê continuamente as etiquetas presentes e sobrescreve
   `www/assets/epc.txt` com o EPC lido. O formato gravado é o `repr` de uma
   lista Python (`[b'...']`), o que obriga o front-end a limpar a string antes
   de usá-la como chave.
2. Em `www/js/app.js`, o método `abreProdutos()` é chamado na inicialização e
   se re-agenda a cada 1 s. Ele busca `assets/epc.txt` e compara o EPC com os
   looks cadastrados em `app.data.videos`.
3. Se o EPC existe na base, o app navega para `/about/`.
4. `www/pages/about.html` monta a tela do look: um vídeo
   (`assets/videos/<EPC>.mp4`) e um card por produto
   (`assets/fotos/<referência>.jpeg`). Ao clicar em um card, os detalhes do
   produto aparecem sobre a foto.
5. A própria página continua consultando o EPC a cada 1 s e volta para a home
   quando a etiqueta sai do alcance do leitor.

## Estrutura de pastas

```
leitorRFID/
├── leitor.py                 # leitura do RFID e escrita do epc.txt
├── package.json              # scripts npm e dependências do front-end
├── leitorRFID.code-workspace # workspace do VS Code
├── assets-src/               # imagens-fonte dos ícones (generate-assets)
└── www/                      # raiz servida como aplicação web
    ├── index.html            # tela inicial
    ├── js/
    │   ├── app.js            # dados dos looks, polling do EPC, métodos
    │   └── routes.js         # rotas do Framework7
    ├── pages/
    │   ├── about.html        # tela do look (vídeo + cards de produto)
    │   ├── form.html         # demo do template (não usada pela aplicação)
    │   ├── dynamic-route.html # demo do template
    │   ├── request-and-load.html # demo do template
    │   └── 404.html          # página de fallback
    ├── assets/
    │   ├── epc.txt           # EPC atual — gerado pelo leitor.py em runtime
    │   ├── debug.txt         # log antigo de depuração (LLRP/sllurp)
    │   ├── fotos/            # fotos dos produtos, por referência
    │   ├── videos/           # vídeos dos looks, por EPC
    │   └── icons/            # ícones do app/PWA
    ├── css/
    │   ├── app.css           # fontes Nunito e estilos próprios
    │   └── icons.css
    ├── fonts/                # Nunito Sans, Material Icons, Framework7 Icons
    └── framework7/           # Framework7 v5 (CSS e JS)
```

## Base de dados dos looks

Os dados ficam embutidos em `www/js/app.js`, na função `data()` do app. Cada
look é identificado por um EPC e agrupa N produtos:

```js
videos: [
  {
    epc: "438011001937500301100200",
    produtos: [
      {
        referencia: "EB323933005",      // nome da foto: assets/fotos/EB323933005.jpeg
        nome: "BLUSA BRILHO PRATA",
        preco: "R$299,90",
        descricao: "Carregue o brilho CS! ...",
        material: "Malha",
        cor: "Prata",
        detalhes_tipo: "Composição do tecido",
        detalhes: "85,5% Viscose/ 5,4% Poliamida/ 3,1% Elastano"
      }
      // ...
    ]
  }
]
```

Regras de mídia:

- **Vídeo do look**: `www/assets/videos/<EPC>.mp4` (usado em `about.html`).
- **Foto do produto**: `www/assets/fotos/<referencia>.jpeg` (usada como fundo
  do card).

Para cadastrar um novo look é preciso adicionar o EPC e seus produtos em
`app.js` e incluir o vídeo correspondente em `www/assets/videos/`.

## Requisitos

- **Hardware**: leitor RFID UHF compatível com a
  [ThingMagic Mercury API](https://www.jadaktech.com/products/thingmagic-rfid/)
  (etiquetas GEN2), acessível via porta serial (`tmr:///dev/virtualcom1` neste
  projeto). A região configurada é `EU3` (Europa) e o plano de leitura usa a
  antena `1`.
- **Python** com a biblioteca `mercury` instalada (fornecida pela ThingMagic).
- **Node.js + npm** para servir o front-end.

## Como executar

### 1. Front-end

```bash
npm install   # instala dependências (http-server, cpy-cli etc.)
npm start     # serve www/ em http://localhost:8080
```

O servidor é o `http-server` apontando para `./www/` na porta `8080`
(veja os scripts em `package.json`). Também é possível usar `npm run serve`,
que é o mesmo comando.

> É importante servir via HTTP: o app faz requisições AJAX para ler
> `assets/epc.txt`, o que não funciona abrindo o `index.html` direto do disco
> (`file://`).

### 2. Leitor RFID

Com o leitor conectado e o ambiente Python configurado:

```bash
python leitor.py
```

O script roda em loop (até 60.000 iterações), aguardando 3 segundos entre
leituras e regravando `www/assets/epc.txt` a cada ciclo.

> Sem o leitor conectado o script falha, pois `mercury.Reader` depende do
> dispositivo serial. Para testar apenas o front-end, edite
> `www/assets/epc.txt` manualmente com um EPC da base.

## Documentação adicional

- [docs/OPERACAO.md](docs/OPERACAO.md) — como subir o totem, verificação
  rápida, problemas comuns e manutenção.
- [docs/CADASTRO.md](docs/CADASTRO.md) — como cadastrar novos looks,
  vídeos, fotos de produtos e o registro em `app.js`.

## Limitações e pontos de atenção

- **Integração por arquivo texto**: o leitor e o front-end se comunicam via
  `epc.txt` com polling de 1 s em ambos os lados (sem WebSocket ou API HTTP).
  Isso simplifica a integração, mas adiciona latência e não trata múltiplas
  etiquetas simultâneas de forma confiável.
- **Parsing frágil do EPC**: o front-end remove todos os caracteres `b` e
  troca `'` por `"` para transformar `[b'...']` em JSON válido. Como EPCs são
  strings hexadecimais, um EPC que contenha a letra `b` seria corrompido.
- **Dados estáticos**: os looks e produtos estão hard-coded em `app.js`; não
  há backend, painel administrativo ou persistência.
- **`leitor.py` sem tratamento de erros**: falhas de leitura ou de escrita no
  arquivo interrompem o script; o reader é recriado a cada iteração e o loop
  tem um número fixo de repetições.
- **Páginas de demonstração**: `form.html`, `dynamic-route.html`,
  `request-and-load.html`, o popup e a tela de login em `index.html` vêm do
  template do Framework7 e não fazem parte do fluxo real da aplicação.
- **`www/assets/epc.txt` é arquivo de runtime** e está versionado no Git;
  `debug.txt` é um log antigo de depuração (LLRP/sllurp) mantido no repositório.
- **Sem build, testes ou lint**: o projeto usa Framework7 v5 e scripts
  clássicos (`var`, `Dom7`), sem bundler ou transpilação.

## Origem do projeto

Gerado com o Framework7 CLI (`framework7 create`) usando o template
`single-view`, tema `aurora`, sem bundler e sem pré-processador CSS. As
dependências originais do gerador estão registradas em `package.json`.

## Recursos

- [Documentação do Framework7 Core](https://framework7.io/docs/)
- [Ícones do Framework7](https://framework7.io/icons/)
- [Fórum da comunidade](https://forum.framework7.io)
