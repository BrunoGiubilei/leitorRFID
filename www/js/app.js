var $$ = Dom7;

var app = new Framework7({
  root: '#app', // App root element

  name: 'LeitorRFID', // App name
  theme: 'aurora', // Automatic theme detection
  // App root data
  data: function () {
    return {
      user: {
        firstName: 'John',
        lastName: 'Doe',
      },
      videos: [
        {
          epc: "438011001937500301100201",
          produtos: [
            {
              referencia: "ES133922604",
              nome: "SAIA MIDI PLISSADA BLUE",
              preco: "R$599,90",
              descricao: "As candy colors mantém a vibe de suavidade, que une feminilidade, romantismo e elegância. Deixe o frescor tomar conta de suas produções com o estilo CS.",
              material: "Tricot",
              cor: "Azul",
              detalhes_tipo: "Composição do tecido",
              detalhes: "80%Acrílico/ 18%Polipropileno/ 1,5%Poliéster/ 0,5% Elastano"
            },
            {
              referencia: "EB033922943",
              nome: "CROPPED BABADO BLUE",
              preco: "R$449,90",
              descricao: "Romântico e elegante, este cropped com babados vai adicionar sofisticação e um estilo unico ao seu look.",
              material: "Tricot",
              cor: "Azul",
              detalhes_tipo: "Composição do tecido",
              detalhes: "80%Acrílico/ 18%Polipropileno/ 1,5%Poliéster/ 0,5% Elastano"
            },
            {
              referencia: "7113455898C",
              nome: "SANDÁLIA HOLOGRÁFICA COLORS",
              preco: "R$329,90",
              descricao: "Holográfico a tendência que é brilhante e fashion chegou e pra completar a CS trouxe elementos clássicos deixando o visual deslumbrante, cheio de estilo e charme!",
              material: "Couro",
              cor: "Verde/ Roxo",
              detalhes_tipo: "Salto",
              detalhes: "7,5cm"
            },
          ]
        },
        {
          epc: "438011001937500301100200",
          produtos: [
            {
              referencia: "EB323933005",
              nome: "BLUSA BRILHO PRATA",
              preco: "R$299,90",
              descricao: "Carregue o brilho CS! Sofisticada e elegante está peça é um dos destaques da temporada, aproveite!",
              material: "Malha",
              cor: "Prata",
              detalhes_tipo: "Composição do tecido",
              detalhes: "85,5% Viscose/ 5,4% Poliamida/ 3,1% Elastano"
            },
            {
              referencia: "ES253933005",
              nome: "SAIA BRILHO PRATA",
              preco: "R$349,90",
              descricao: "Carregue o brilho CS! Sofisticada e elegante está peça é um dos destaques da temporada, aproveite!",
              material: "Malha",
              cor: "Prata",
              detalhes_tipo: "Composição do tecido",
              detalhes: "85,5% Viscose/ 5,4% Poliamida/ 3,1% Elastano"
            },
            {
              referencia: "A113694553C",
              nome: "PULSEIRA SEA SILVER",
              preco: "R$199,90",
              descricao: "Mais estilo ao look! Nesta temporada invista em pulseiras com o brilho CS e nem pense em sair de casa sem elas. Faça um mix e arrase!",
              material: "Metal",
              cor: "Prata",
              detalhes_tipo: "Dimensões",
              detalhes: "18,5 x 3"
            },
            {
              referencia: "7213399005C",
              nome: "SANDÁLIA SILVER PÉROLAS",
              preco: "R$549,90",
              descricao: "Prepare-se para a tendência mais luxuosa e delicada da estação: as pérolas! Nesta trend, elas aparecem como aplicações e deixa a peça um charme.",
              material: "Couro",
              cor: "Silver",
              detalhes_tipo: "Salto",
              detalhes: "9cm"
            },
            {
              referencia: "EV723922007",
              nome: "VESTIDO MIDI WHITE TRICOT",
              preco: "R$999,90",
              descricao: "Elegância e Sofisticação são as palavras que definem este vestido. Uma peça de tirar o fôlego, para as ocasiões que o objetivo é brilhar!",
              material: "Tricot",
              cor: "Branco",
              detalhes_tipo: "Composição do tecido",
              detalhes: "50% Polipropileno / 30% Acrílico / 20% Poliéster"
            },
            {
              referencia: "B023322402C",
              nome: "CLUTCH SILVER",
              preco: "R$399,90",
              descricao: "Abuse do estilo único desta clutch, com formato exclusivo e materiais incriveis, super poderosa! Ideal para a CSLover que busca elegância e sofisticação.",
              material: "Poliéster",
              cor: "Cinza",
              detalhes_tipo: "Medidas",
              detalhes: "3x20x10cm"
            },
            {
              referencia: "9303322402C",
              nome: "PLATAFORMA PRATA COSTURE",
              preco: "R$399,90",
              descricao: "Os hits mais cobiçados da grife voltam em um retorno triunfal! Não deixe passar a oportunidade de ter esta peça única cheia de estilo e glamour.",
              material: "Poliéster",
              cor: "Prata",
              detalhes_tipo: "Salto",
              detalhes: "10cm"
            }
          ]
        }
      ]
    };
  },
  // App root methods
  methods: {
    // Consulta o EPC lido pelo leitor (epc.txt) a cada segundo e navega
    // para a tela do look quando o EPC pertence à base de looks.
    abreProdutos: function() {
      var self = this;

      self.methods.getEPC().then(function(request) {
        if (request.data.length > 0) {
          if (JSON.parse(request.data).epc.length > 2) {
            self.data.epc = JSON.parse(request.data).epc;
            // O leitor.py grava o EPC como repr de lista Python, ex.:
            // "[b'438011001937500301100200']". O código remove o "b" e troca
            // as aspas simples por duplas para obter o EPC puro via JSON.
            if (self.data.videos.find(function(e){return e.epc === JSON.parse(self.data.epc.replace(new RegExp("b".replace(/([.*+?^=!:${}()|\[\]\/\\])/g, "\\$1"), 'g'), '').replace(new RegExp("'".replace(/([.*+?^=!:${}()|\[\]\/\\])/g, "\\$1"), 'g'), '"'))[0]}) !== undefined) {
              self.view.main.router.navigate('/about/');
            }
          }
        }
      });

      // Re-agenda o polling: o app nunca para de consultar o EPC.
      setTimeout(function() {
        self.methods.abreProdutos();
      },1000);
    },
    // Lê o arquivo www/assets/epc.txt servido pelo http-server.
    getEPC: function() {
      var self = this;
      return self.request.promise.get("assets/epc.txt");
    },
  },
  // App routes
  routes: routes,
  on: {
    init: function () {
      var self = this;

      self.methods.abreProdutos();
    }
  }
});

// Login Screen Demo
$$('#my-login-screen .login-button').on('click', function () {
  var username = $$('#my-login-screen [name="username"]').val();
  var password = $$('#my-login-screen [name="password"]').val();

  // Close login screen
  app.loginScreen.close('#my-login-screen');

  // Alert username and password
  app.dialog.alert('Username: ' + username + '<br>Password: ' + password);
});