# Guia de operação

Como colocar o LeitorRFID em funcionamento em um totem/quiosque e o que
verificar quando algo não funciona.

## Visão geral

O totem roda dois processos em conjunto:

| Processo | Papel | Comando |
| --- | --- | --- |
| `http-server` | Serve o front-end em `http://localhost:8080` | `npm start` |
| `leitor.py` | Lê o RFID e atualiza `www/assets/epc.txt` | `python leitor.py` |

Se qualquer um dos dois parar, a experiência para: sem o servidor a tela não
carrega; sem o `leitor.py` o EPC nunca muda e nenhum look é aberto.

## Pré-requisitos

- Leitor RFID ThingMagic conectado (porta serial exposta como
  `/dev/virtualcom1`).
- Python com a biblioteca `mercury` instalada.
- Node.js e npm.
- Navegador moderno (Chrome/Chromium recomendado para totem).

## Subindo o totem

1. **Instale as dependências** (só na primeira vez ou após mudança no
   `package.json`):

   ```bash
   npm install
   ```

2. **Inicie o servidor web**:

   ```bash
   npm start
   ```

   O navegador deve abrir automaticamente em `http://localhost:8080`. Se não
   abrir, acesse manualmente.

3. **Conecte o leitor e inicie a leitura** em outro terminal:

   ```bash
   python leitor.py
   ```

4. **Coloque o totem em modo quiosque** no navegador (tela cheia, sem barras):

   ```bash
   chromium --kiosk http://localhost:8080
   ```

## Verificação rápida

- A tela inicial mostra o logo e o botão “COLOQUE AQUI SEU PRODUTO”.
- Aproxime uma peça cadastrada: a tela deve trocar para o vídeo do look com os
  cards de produto.
- Retire a peça: a tela deve voltar sozinha para a inicial.
- Para conferir o EPC atual sem a interface:

  ```bash
  cat www/assets/epc.txt
  # {"epc":"[b'438011001937500301100200']"}
  ```

## Problemas comuns

| Sintoma | Causa provável | O que fazer |
| --- | --- | --- |
| Tela branca ou 404 | Servidor não está rodando / arquivo removido | Rode `npm start` e confira `http://localhost:8080` |
| Peça aproximada não abre nada | EPC não está cadastrado em `app.js` | Ver [CADASTRO.md](CADASTRO.md) |
| Nada acontece nunca | `leitor.py` parado ou leitor desconectado | Veja o terminal do script; confirme `/dev/virtualcom1` |
| Vídeo não aparece | Arquivo `www/assets/videos/<EPC>.mp4` ausente | Inclua o vídeo com o nome exato do EPC |
| Foto em branco no card | `www/assets/fotos/<referencia>.jpeg` ausente | Inclua a foto com o nome exato da referência |
| Abre o look e volta na hora | EPC lido não bate com a base (parsing/leitura instável) | Confira o conteúdo do `epc.txt` e a base em `app.js` |
| Sempre abre o mesmo look | Etiqueta presa perto da antena | Afaste/remova a etiqueta do campo de leitura |
| Mudanças em `app.js` não aparecem | Cache do navegador | Recarregue com cache limpo (`Ctrl+Shift+R`) |

## Manutenção

- **Mídia**: vídeos ficam em `www/assets/videos/` e fotos em
  `www/assets/fotos/`. Não é preciso reiniciar nada para trocar arquivos; o
  próximo carregamento da página já usa os novos.
- **Base de looks**: alterações em `www/js/app.js` exigem recarregar a página
  (e limpar o cache, se necessário).
- **Reinício**: para reiniciar o totem, derrube os dois processos
  (`Ctrl+C` em cada terminal) e suba novamente na ordem servidor → leitor.
- **Logs**: o `leitor.py` não gera log próprio; erros aparecem no terminal.
  `www/assets/debug.txt` é um log histórico de depuração e não é atualizado
  pela aplicação.
