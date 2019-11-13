#! /usr/bin/python
import mercury
import time

for x in range(60000):
  time.sleep(3)
  f = open("www/assets/epc.txt", "w")
  reader = mercury.Reader("tmr:///dev/virtualcom1")
  reader.set_region("EU3")
  reader.set_read_plan([1], "GEN2")
  leitura = reader.read()
  f.write('{"epc":"'+str(leitura)+'"}')
  f.close()