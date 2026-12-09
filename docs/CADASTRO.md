# Cadastro de looks e produtos

Como adicionar um novo look (conjunto de produtos) à vitrine RFID.

## Resumo do que é necessário

1. O **EPC** da etiqueta que identifica o look.
2. Um **vídeo** do look: `www/assets/videos/<EPC>.mp4`.
3. Uma **foto** de cada produto: `www/assets/fotos/<referencia>.jpeg`.
4. Um **registro** do look em `www/js/app.js`.

## 1. Capturar o EPC

O EPC é o código gravado na etiqueta RFID da peça. Para descobri-lo:

- Com o leitor conectado, rode `python leitor.py` e aproxime a peça; o valor
  aparece em `www/assets/epc.txt`:

  ```json
  {"epc":"[b'438011001937500301100200']"}
  ```

- Ou use o software do fabricante do leitor para ler a etiqueta.

O EPC usado no cadastro é a parte entre aspas, sem o `b` e sem as aspas
simples: `438011001937500301100200`.

> Cada look precisa de um EPC único. Dois looks com o mesmo EPC: o primeiro
> encontrado na lista vence.

## 2. Adicionar o vídeo do look

Copie o vídeo para:

```
www/assets/videos/<EPC>.mp4
```

Por exemplo: `www/assets/videos/438011001937500301100200.mp4`.

O nome do arquivo deve ser **exatamente** o EPC, sem espaços. O vídeo é
carregado em `about.html` como `../assets/videos/{{epc}}.mp4`.

## 3. Adicionar as fotos dos produtos

Cada produto é exibido como um card com a foto como fundo. Copie a imagem
para:

```
www/assets/fotos/<referencia>.jpeg
```

`referencia` é o código da peça usado também no campo `referencia` do
cadastro (ex.: `EB323933005` → `www/assets/fotos/EB323933005.jpeg`).

> Atenção à extensão: o código referencia `.jpeg`. Arquivos `.jpg` com outro
> nome não serão encontrados.

## 4. Registrar o look em `app.js`

Abra `www/js/app.js` e, dentro de `data()`, adicione um item ao array
`videos`:

```js
{
  epc: "438011001937500301100200",
  produtos: [
    {
      referencia: "EB323933005",
      nome: "BLUSA BRILHO PRATA",
      preco: "R$299,90",
      descricao: "Carregue o brilho CS! ...",
      material: "Malha",
      cor: "Prata",
      detalhes_tipo: "Composição do tecido",
      detalhes: "85,5% Viscose/ 5,4% Poliamida/ 3,1% Elastano"
    },
    {
      referencia: "ES253933005",
      nome: "SAIA BRILHO PRATA",
      preco: "R$349,90",
      descricao: "Carregue o brilho CS! ...",
      material: "Malha",
      cor: "Prata",
      detalhes_tipo: "Composição do tecido",
      detalhes: "85,5% Viscose/ 5,4% Poliamida/ 3,1% Elastano"
    }
  ]
}
```

### Campos do produto

| Campo | Uso na tela |
| --- | --- |
| `referencia` | Nome do arquivo da foto e código exibido no card |
| `nome` | Título em destaque |
| `preco` | Preço no canto do card |
| `descricao` | Texto descritivo |
| `material` | Material (exibido como “material - cor”) |
| `cor` | Cor (exibido como “material - cor”) |
| `detalhes_tipo` | Rótulo do detalhe técnico (ex.: “Salto”, “Composição do tecido”) |
| `detalhes` | Valor do detalhe técnico |

A ordem dos produtos no array é a ordem em que os cards aparecem na tela.

## 5. Testar

1. Recarregue `http://localhost:8080` com cache limpo (`Ctrl+Shift+R`).
2. Aproxime a peça do leitor (ou edite `www/assets/epc.txt` manualmente com o
   EPC novo, entre aspas, no formato `{"epc":"[b'<EPC>']"}`).
3. Confira se o vídeo toca e se todos os cards aparecem com foto.
4. Clique em cada card para ver os detalhes.
5. Retire a peça e verifique se a tela volta para a inicial.

## Checklist rápido

- [ ] EPC capturado e único
- [ ] `www/assets/videos/<EPC>.mp4` presente
- [ ] `www/assets/fotos/<referencia>.jpeg` presente para cada produto
- [ ] Look adicionado ao array `videos` em `app.js`
- [ ] Testado com a etiqueta real no leitor
