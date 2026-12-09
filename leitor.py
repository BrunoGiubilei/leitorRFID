#! /usr/bin/python
"""
Ponte entre o leitor RFID e a aplicação web.

Lê continuamente as etiquetas RFID (EPC) ao alcance da antena e grava o
resultado em www/assets/epc.txt, de onde o front-end (www/js/app.js) o
consome. O formato gravado é o repr de uma lista Python -- por exemplo
{"epc":"[b'438011001937500301100200']"} -- e o JavaScript limpa essa
string antes de comparar com a base de looks.

Requisitos: leitor ThingMagic acessível em tmr:///dev/virtualcom1 e a
biblioteca Python `mercury` instalada.
"""
import mercury
import time

# Loop principal: até 60000 leituras, uma a cada 3 segundos.
for x in range(60000):
  time.sleep(3)
  f = open("www/assets/epc.txt", "w")
  # Reconecta ao leitor a cada ciclo (porta serial virtual).
  reader = mercury.Reader("tmr:///dev/virtualcom1")
  reader.set_region("EU3")  # região regulatória: Europa
  reader.set_read_plan([1], "GEN2")  # antena 1, protocolo EPC Gen2
  leitura = reader.read()  # lista de EPCs lidos, ex.: [b'4380...']
  f.write('{"epc":"'+str(leitura)+'"}')
  f.close()