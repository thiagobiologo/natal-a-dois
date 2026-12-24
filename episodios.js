// [título, categoria, falas]. C = quem narra, M = quem comenta, P = pausa: pergunta|opção A|opção B
// A Nome, jeito de falar|fala = personagem principal, lido por quem narra; B Nome, jeito|fala = os outros personagens, lidos por quem comenta
const HISTORIAS = [
["A última parcela", "Se apaixonar", `
C Quem mandou essa história foi a Neide. Quarenta e quatro anos, manicure, moradora do Jabaquara, numa casa de fundo que ela jura que um dia ainda vai rebocar.
C A Neide é daquelas que anota tudo. Tem caderninho de cliente, caderninho de conta e caderninho de raiva.
M Caderninho de raiva eu preciso. Onde vende?
C Ela se separou do Claudemir faz seis anos, depois de descobrir que ele pagava o plano de celular de uma moça de Interlagos. No cartão dela.
M Trair já é feio. Trair no cartão da esposa é falta de educação.
C Ficou a filha, a Isadora, hoje com vinte e um, fazendo faculdade de radiologia à noite. E é por causa dela que tudo começa.
B Isadora, filha direta e sem paciência|Mãe, são três mensalidades atrasadas. Três mil e oitocentos. Se eu não quitar, perco o estágio.
A Neide, fala ligeiro e anota tudo|Você não perde nada. Deixa comigo, que sua mãe faz unha até cair o dedo.
B Isadora, filha direta e sem paciência|Unha não paga faculdade, mãe.
M Paga. A Neide passou quatro meses juntando. Fez unha até de domingo, vendeu a air fryer e um conjunto de panela que nunca tinha saído da caixa.
C Na sexta, onze e meia da noite, ela morta de cansaço, abre o banco pra mandar o dinheiro. Procura "Isa" nos contatos.
M Não gostei desse "procura".
C O dedo escorrega e vai no de cima. "Ingrato". Era assim que o ex estava salvo.
M Ela mandou três mil e oitocentos pro Ingrato?
A Neide, fala ligeiro e anota tudo|Senha, confirma, pronto. Dorme em paz, minha filha, que mamãe resolveu.
C A tela mostrou o nome de quem ia receber, e ela nem leu. Só quando foi mandar o comprovante pra menina é que viu: não era Isadora. E também não era Claudemir.
M Ai, meu estômago.
C Era um tal de Gilson Batista de Moraes. O Claudemir tinha trocado de número fazia dois anos, e a linha antiga agora era de outra pessoa.
M Ela se trancou no banheiro, chorou de soluçar, xingou o próprio dedão. Depois lavou o rosto e ligou pro número, quase meia-noite.
B Gilson, voz grave e calma|Alô.
A Neide, fala ligeiro e anota tudo|Boa noite o senhor não me conhece eu fiz um Pix errado era da faculdade da minha filha eu vendi até a air fryer.
B Gilson, voz grave e calma|Moça, respira. Eu vou olhar e devolvo. Só não desliga chorando, que eu não durmo.
M Gostei. Mas golpista também é educado.
C Cinco minutos depois ele ligou de volta, e a voz tinha mudado.
B Gilson, voz grave e calma|Dona Neide, deu um problema. Meu cheque especial está estourado faz meses. O dinheiro caiu e o banco engoliu três mil, na mesma hora.
A Neide, fala ligeiro e anota tudo|Engoliu? Engoliu como? Banco agora tem boca?
B Gilson, voz grave e calma|Sobraram oitocentos, estou mandando agora. O resto virou juro.
P Se fosse com vocês, acreditariam nessa história do cheque especial?|Acredito, o banco engole mesmo|Nunca, é golpe com voz bonita
M Eu já tive o nome sujo. Banco engole antes de a gente dizer bom dia.
B Gilson, voz grave e calma|Eu não tenho os três mil. Mas eu não vou ficar com o que é seu. Dá pra ser dez parcelas de trezentos, toda sexta?
A Neide, fala ligeiro e anota tudo|Dá. Mas em dinheiro, na minha mão, e eu quero ver seu RG.
C Primeira sexta. Ela marca na padaria da estação Conceição, seis da tarde, e leva a vizinha, a Creuza, sentada na mesa do lado fingindo que não conhece.
M A Creuza de guarda-costas. Quantos anos?
C Sessenta e um, um metro e meio, com um cabo de guarda-chuva.
B Creuza, vizinha que cochicha gritando|Neide, eu não te conheço, viu? Mas se ele piscar errado, eu desço o cabo.
A Neide, fala ligeiro e anota tudo|Fica na sua mesa, Creuza. E para de olhar pra cá.
M Chega o Gilson. Quarenta e sete anos, grande, camisa social preta passada com capricho, cabelo grisalho cortado rente, e umas mãos muito limpas.
C Ele põe o RG na mesa antes de ela pedir. Depois as notas, contadas, presas num clipe. E um pão de queijo que ela não tinha pedido.
B Gilson, voz grave e calma|A senhora tem cara de quem não jantou.
M Eu sou fraco pra homem que repara se a pessoa comeu.
A Neide, fala ligeiro e anota tudo|Jantei não. E o senhor faz o quê da vida, pra andar tão engomado?
B Gilson, voz grave e calma|Eu... sou motorista.
M Ele demorou um segundo a mais. Ela reparou no segundo a mais. Foi pro caderninho.
C Segunda sexta, mesma padaria, sem a Creuza, porque a Creuza tinha médico. Terceira sexta, sem a Creuza, porque a Neide esqueceu de chamar.
B Creuza, vizinha que cochicha gritando|Esqueceu. Sei. E fez escova pra esquecer melhor.
C Na terceira, os dois ficaram até a padaria começar a empilhar cadeira.
B Gilson, voz grave e calma|Eu sou viúvo de ex viva. Ela foi embora dizendo que não aguentava mais. E esse cheque especial veio de dois anos pagando o tratamento da minha mãe, que morreu em março.
A Neide, fala ligeiro e anota tudo|O meu foi embora no meu cartão de crédito, com uma moça de Interlagos.
B Gilson, voz grave e calma|E quem cuidou da senhora nessa época?
C Ela abriu a boca pra responder e não saiu nada. Fazia seis anos que ninguém perguntava.
M Agora pegou.
C Quarta sexta, ele acompanha ela até a porta de casa. No portão, a mão dele encosta na dela pra entregar o envelope e nenhum dos dois solta.
M Ela sentiu o cheiro dele, sabonete e um fundo de flor. Flor. Homem com cheiro de lírio.
A Neide, fala ligeiro e anota tudo|Tem mulher. Homem não se perfuma de lírio sozinho.
M Na quinta parcela, a Creuza chega esbaforida.
B Creuza, vizinha que cochicha gritando|Eu vi! Saindo de uma floricultura de braço com uma loira, os dois rindo, ele com um buquê deste tamanho!
C Na sexta parcela ele sai correndo no meio do café, porque o telefone tocou.
B Gilson, voz grave e calma|A família já chegou? Estou indo. Desculpa, Neide, eu tenho que ir.
M Qual família? Ele tem outra família!
B Isadora, filha direta e sem paciência|Mãe, você está se apaixonando por um estranho que te deve dinheiro e some quando toca o telefone.
P O que a Neide deve fazer agora?|Perguntar na cara dura o que ele esconde|Seguir o homem quando ele sair correndo
M Ela escolheu seguir. Neide é Neide.
M Sétima sexta, o telefone toca, ele pede desculpa e sai. Ela pega um carro de aplicativo.
A Neide, fala ligeiro e anota tudo|Moço, segue aquele Gol prata. Sem pergunta, que eu dou cinco estrelas.
C O Gol para na Vila Mariana, numa garagem. Quinze minutos depois sai de lá um carro comprido, preto, brilhando, com as cortininhas fechadas. E quem está no volante, de gravata, é o Gilson.
M Carro de funerária!
C Ele é motorista de funerária há dezenove anos. A camisa preta era uniforme. A família que tinha chegado era a do falecido. E a loira vendia coroa pra ele havia dez anos.
M E eu aqui achando que ele tinha três filhos em Santo Amaro.
C A Neide devia ter ido embora. Mas o carro entrou no Cemitério de Congonhas e ela foi junto, ficou atrás de um muro.
C Viu um velório pequeno, três pessoas só. Um senhor de idade, sem parente pra ajudar no caixão.
M E quem pegou?
C O Gilson, que era pago só pra dirigir, tirou o paletó, pegou uma alça e carregou. Depois ficou até o fim, de cabeça baixa, por um homem que ele nunca tinha visto.
C Ela escreveu assim no e-mail.
A Neide, fala ligeiro e anota tudo|Ali, atrás do muro, com o salto afundando na terra, eu vi que estava perdida.
M Eu vou chorar no meio do Natal, é isso?
C Quando ele voltou pro carro, ela estava encostada na porta. Ele ficou cinza.
B Gilson, voz grave e calma|A minha ex me largou por causa disso. Dizia que não queria mão de defunto nela.
M A Neide pegou a mão dele, olhou bem e virou a palma pra cima.
A Neide, fala ligeiro e anota tudo|Eu sou manicure. Já vi mão muito pior em gente viva.
M ESSA MULHER. Aplausos.
C Ele riu e chorou junto. Encostou a testa na dela. O beijo foi ali, do lado do carro fúnebre, coisa que ela pede pra vocês não julgarem.
C Daí em diante foi namoro com data marcada. Toda sexta. Envelope, pão de queijo, e depois o sofá dela. Oitava, nona.
M E quando acabar a décima?
C Pois é. Na sexta da oitava parcela, o próprio Gilson solta, mexendo o café.
B Gilson, voz grave e calma|Caiu um acerto atrasado da firma, sete e meio, agora dá pra respirar. Er... esse pão de queijo está bom hoje, né?
M A Neide não somou nada. Só achou bonito o homem respirando, guardou os trezentos na bolsa e foi feliz pra casa. No jantar contou, toda contente, que o Gilson ia sair do aperto.
B Isadora, filha direta e sem paciência|Sete mil e quinhentos, mãe? Na mão dele? E hoje ele te pagou quanto?
A Neide, fala ligeiro e anota tudo|Trezentos.
B Isadora, filha direta e sem paciência|Senta.
M A filha fez a conta que o coração não deixou a mãe fazer. Então ele tinha o dinheiro inteiro?
C Tinha. O acerto caiu na primeira semana de dezembro, e ele continuou levando trezentinho em nota miúda, com a mesma cara de apertado.
B Isadora, filha direta e sem paciência|Ele tá te enrolando, mãe. Quem mente em dinheiro mente em tudo.
M E a Neide gelou, porque mentira no cartão era a ferida dela. O Claudemir começou assim, com uma coisinha.
P Ele podia pagar tudo e escondeu. Isso é o quê?|Mentira grave, igual às outras|A coisa mais fofa que já ouvi
M Pera que eu estou dividido. É fofo, mas é o dinheiro dela, a filha precisando.
C Foi o que ela pensou. A Isadora tinha pedido prazo na faculdade duas vezes em novembro.
M Chega a décima sexta, que caiu dia vinte e quatro de dezembro. Ela não vai de escova. Vai de cara fechada e com o caderninho de raiva aberto. Ele chega, põe o envelope na mesa. Ela não pega.
A Neide, fala ligeiro e anota tudo|Você recebeu sete e meio. Dava pra ter me pagado tudo de uma vez?
B Gilson, voz grave e calma|Dava.
A Neide, fala ligeiro e anota tudo|E por que continuou me pagando em pedaço?
M O homem, daquele tamanho, ficou mexendo no clipe das notas.
B Gilson, voz grave e calma|Porque se eu pagasse tudo, a senhora dizia obrigada e sumia. Eu não sabia pedir pra ver a senhora sem dever.
M Meu Deus.
A Neide, fala ligeiro e anota tudo|E a minha filha? Minha filha passou novembro pedindo prazo na secretaria, morrendo de vergonha.
M Isso ele não sabia. Ela nunca tinha contado do prazo, por orgulho, pra ele não se sentir mal.
B Gilson, voz grave e calma|Então eu fiz uma coisa muito errada. Achei que estava custando só pra mim. Abre depois. Se não quiser me ver mais, está certa.
M Ele levantou, deixou o envelope e foi embora, porque tinha plantão.
C Ela abriu em casa, com a Creuza do lado. Dentro, os trezentos reais. E um comprovante.
B Creuza, vizinha que cochicha gritando|Neide, isso aqui é o boleto da Isadora! Aquele preso com ímã na geladeira! Está pago no dia seis de dezembro!
M E ninguém viu que estava pago?
C A faculdade mandou a baixa pro e-mail antigo da menina, um que ela fez com quinze anos e nunca mais abriu. E o portal ela nem olhava. O segundo prazo ia até janeiro, e ela não queria ver aquele número antes da hora.
B Creuza, vizinha que cochicha gritando|Tem letra dele atrás: isso não é parcela. Isso não se devolve. E não é pra você ficar comigo por causa disso.
P Onze da noite da véspera. O que a Neide faz?|Vai até a funerária de vestido e tudo|Espera ele pedir desculpa direito
M Ela foi. De chinelo, porque saiu com pressa. Levou um prato de rabanada embrulhado em pano.
M Achou o Gilson sentado sozinho na salinha do plantão, comendo biscoito de água e sal, vendo missa na televisão. Pôs o prato na mesa.
A Neide, fala ligeiro e anota tudo|Agora eu que estou te devendo. Três mil e oitocentos.
B Gilson, voz grave e calma|Não precisa pagar.
A Neide, fala ligeiro e anota tudo|Vou pagar em parcelas. Toda sexta. Pelo resto da vida, se o juro for alto.
M Eu levanto essa mesa de tanto amor.
C Faz um ano. A Isadora chama ele de Gilsão.
B Creuza, vizinha que cochicha gritando|E eu já avisei que quero o carro dele no meu velório. Com desconto!
M E a Neide jogou fora o caderninho de raiva. Quer dizer. Guardou na gaveta.
`],
["Senha 47", "Natal", `
C O homem dessa história se chama Sidnei, cinquenta e oito anos, de Osasco. Quem escreveu foi ele mesmo, e avisou logo.
A Sidnei, grosso no tom e mole por dentro|Eu sou o errado. Não passem pano.
M Gostei da sinceridade. Já quero brigar com ele.
C O Sidnei foi trinta anos encarregado de estoque numa distribuidora de autopeça. Homem de horário, de chave no cinto, de dizer "na minha casa quem manda".
M Casado com a Marlene, cabeleireira, salão na garagem. Uma filha só, a Jéssica, que era a menina dos olhos dele.
M Entre os clientes tinha o seu Nivaldo, um senhor vaidoso que tingia a barba com ela toda sexta e cuidava de evento em shopping.
A Sidnei, grosso no tom e mole por dentro|Lá vem o barbinha tingir a barba de novo.
B Marlene, fala baixo e não desperdiça palavra|É cliente, Sidnei. E paga em dia.
C Quando a Jéssica era pequena, antes de dormir, ele inventava uma música boba sobre um tatu chamado Onofre, que perdia o sapato.
M Um tatu de sapato.
A Sidnei, grosso no tom e mole por dentro|O Onofre perdeu o sapato, procurou debaixo do prato.
M E ia inventando rima até a menina apagar. Essa música só existia na boca dele.
C A Jéssica cresceu, estudiosa, passou em enfermagem. Com vinte anos, chega em casa.
B Jéssica, teimosa igual ao pai|Pai, mãe, eu estou grávida.
M O pai da criança, um rapaz do mercadinho, já tinha avisado que não era com ele. O Sidnei levantou da mesa e disse a frase que, segundo ele, ouve todo dia há oito anos.
A Sidnei, grosso no tom e mole por dentro|Ou tira o nome desse moleque da sua vida e some com essa vergonha, ou some você.
M Ah não. Some você, Sidnei.
C Ela sumiu. Arrumou duas malas, olhou pra mãe, olhou pra ele. Ele ligou a televisão no jogo. E ainda avisou a Marlene.
A Sidnei, grosso no tom e mole por dentro|Se for atrás, nem precisa voltar.
B Marlene, fala baixo e não desperdiça palavra|Está certo, Sidnei.
C A Marlene chorou uma semana e depois secou. Secou rápido. Ele achou que ela tinha concordado.
M Mãe que seca o choro rápido está aprontando alguma.
C Passam os anos. Em outubro do ano passado, a distribuidora fecha. O Sidnei com cinquenta e tantos, mandando currículo, sem resposta. A rescisão foi acabando e o carro foi junto.
C Em novembro agora, o seu Nivaldo para no portão.
B Seu Nivaldo, vaidoso e cheio de dedos|Sidnei, meu querido, o shopping está precisando de Papai Noel. Dois mil e duzentos o contrato, mais vale-refeição.
A Sidnei, grosso no tom e mole por dentro|Eu fui encarregado de trinta homens. Não vou balançar sino pra criança catarrenta.
M Vai balançar sim.
C Ele quase ofendeu o homem. Três dias depois estava provando a roupa.
M O "na minha casa quem manda" de gorrinho.
C Barriga ele já tinha. A barba era postiça, cobria a cara até o olho. Com os óculos, nem a Marlene reconhecia.
M E ele descobriu uma coisa que não esperava: ele era bom. Criança sentava e contava tudo. Um queria bicicleta, uma queria que o irmão fosse devolvido pra maternidade.
B Menino da fila, sussurrando sério|Papai Noel, eu não quero brinquedo. Faz meu pai parar de gritar.
C Esse ele disse que teve que ir ao banheiro depois.
B Menina da fila, curiosa e sem freio|Papai Noel, você tem filho?
A Sidnei, grosso no tom e mole por dentro|Não. Só rena.
B Menina da fila, curiosa e sem freio|Que pena. Você ia ser um pai legal.
M A vida avisando e ele fingindo que é a barba coçando.
C Dia dezoito de dezembro, sete e quarenta da noite, a fila distribuindo senha. Sobe no tablado a senha quarenta e sete.
M Uma menina de uns sete anos, duas marias-chiquinhas, um tênis que acendia e um elefante de pelúcia sem um olho.
A Sidnei, grosso no tom e mole por dentro|Ho, ho, ho. Como é seu nome, princesa?
B Alice, sete anos, mandona e doce|Não sou princesa, sou Alice. Vou ser médica de bicho. O Papai Noel conserta gente?
A Sidnei, grosso no tom e mole por dentro|Que gente, Alice?
B Alice, sete anos, mandona e doce|A minha mãe. Ela chora no banheiro e liga o chuveiro pra eu não ouvir.
M Ai, não.
A Sidnei, grosso no tom e mole por dentro|E por que ela chora?
B Alice, sete anos, mandona e doce|Porque o pai dela não gosta dela. Eu queria pedir pra ele gostar.
M O Sidnei disse que o ar-condicionado do shopping pareceu desligar. Mas ainda não caiu a ficha. Tem muito pai ruim no mundo.
C Aí a menina ficou com preguiça de falar e começou a cantarolar, balançando o pé.
B Alice, sete anos, mandona e doce|O Onofre perdeu o sapato, procurou debaixo do prato.
M SIDNEI DO CÉU.
C Ele estava com a neta no joelho. A neta que ele mandou sumir antes de nascer.
M Ele olhou pra fila. Encostada na grade, de uniforme de técnica de enfermagem, olheira funda, mexendo no celular, a Jéssica. Oito anos mais velha, o cabelo curto, o mesmo jeito de morder o canto da boca.
P Ele está fantasiado e ela não reconheceu. O que ele faz?|Tira a barba ali na frente de todo mundo|Fica quieto e tenta descobrir mais
M Ele não conseguiu fazer nada. Travou. A ajudante de duende teve que cutucar pra tirar a foto. A Alice desceu e, antes de ir, virou.
B Alice, sete anos, mandona e doce|Se consertar ela, pode deixar o meu brinquedo pra outro.
C Elas foram embora. E ele pediu quinze minutos, trancou no banheiro de funcionário e chorou dentro da barba até a cola soltar.
M Bem feito. E ao mesmo tempo tadinho.
C Naquela noite ele chega em casa e olha pra Marlene fazendo janta. Quase conta. Não conta.
A Sidnei, grosso no tom e mole por dentro|Marlene... só por curiosidade. Onde você acha que a menina anda?
B Marlene, fala baixo e não desperdiça palavra|Não sei, Sidnei. Você mandou não saber.
M Ela nem virou do fogão. Ele foi dormir achando que ela estava magoada. Ela não estava magoada. Ela estava mentindo.
C No dia seguinte, ele está no vestiário e a foto da senha quarenta e sete não saiu do sistema, porque a mãe não passou pra pagar. Vinte e cinco reais.
M Ela não tinha os vinte e cinco.
C Ele pagou do bolso dele e guardou a foto na carteira. No verso da senha, a mãe tinha anotado um telefone, pro caso de a impressora falhar.
C Ele ficou dois dias olhando o número, escrevendo e apagando.
A Sidnei, grosso no tom e mole por dentro|Sou seu pai. Não. Me perdoa. Não. Você engordou? Meu Deus, apaga, apaga.
M Pai brasileiro não tem conserto.
C Dia vinte e um, a Alice volta. Sozinha com uma senhora de cabelo vermelho, de bolsa grande, que ficou de costas na fila comprando sorvete.
B Alice, sete anos, mandona e doce|Hoje foi a vó que me trouxe.
A Sidnei, grosso no tom e mole por dentro|Que vó?
B Alice, sete anos, mandona e doce|A vó Lene. Ela vai todo sábado em casa. Ela paga o meu balé.
C O Sidnei olha pro sorvete. A senhora de cabelo vermelho vira de perfil.
M NÃO ACREDITO. A MARLENE.
C A Marlene. A mulher dele. Que sábado "fazia cabelo em domicílio" há sete anos.
C Sete anos pegando dois ônibus até Carapicuíba. Pagou o parto, o balé, o material da escola. Do dinheiro do salão, que ele chamava de "o dinheirinho dela".
M O dinheirinho sustentou uma família inteira e ele achando que era esmalte.
C E ela tinha pintado o cabelo de vermelho fazia um mês. Ele não notou.
M Merecia a expulsão só por isso.
C E ele, de barba, na cadeira, teve que ouvir a neta continuar.
B Alice, sete anos, mandona e doce|A vó falou que o vô é bravo, mas que um dia o coração dele desentope.
A Sidnei, grosso no tom e mole por dentro|E você... quer conhecer esse vô?
B Alice, sete anos, mandona e doce|Só se ele pedir desculpa pra minha mãe primeiro.
P Agora que ele sabe de tudo, qual o primeiro passo?|Confrontar a Marlene pela mentira|Engolir o orgulho e procurar a filha
M A primeira reação dele foi a pior. Chegou em casa bufando.
A Sidnei, grosso no tom e mole por dentro|Você me enganou sete anos!
C A Marlene, que passou a vida falando baixo, desligou o fogo, sentou e disse que sim.
B Marlene, fala baixo e não desperdiça palavra|Enganei. E enganava mais sete. Você queria uma mulher que obedecesse ou uma mãe pra sua filha? Não dava pra ter as duas.
A Sidnei, grosso no tom e mole por dentro|Na minha casa...
B Marlene, fala baixo e não desperdiça palavra|Na casa que eu estou pagando sozinha há quatorze meses, Sidnei?
C Falou tudo isso firme. E aí a mulher que aguentou sete anos sem piscar desmontou em cima da mesa, soluçando. Ele ficou parado do lado, com a mão no ar, sem saber se podia encostar.
B Marlene, fala baixo e não desperdiça palavra|E quem você acha que mandou o barbinha te chamar pro shopping?
M Não. O emprego foi ela?
C Foi ela. A Jéssica trabalha numa clínica do lado, e todo dezembro leva a menina pra ver o Papai Noel dali.
B Marlene, fala baixo e não desperdiça palavra|Passei três meses tingindo a barba do Nivaldo de graça pra ele te convencer. E fiz o homem jurar segredo.
B Marlene, fala baixo e não desperdiça palavra|E hoje eu mesma levei a Alice, porque eu precisava ver com o meu olho se você aguentava olhar pra ela sem estragar.
M Essa mulher devia comandar um país. E ele achando que tinha arrumado emprego pelo currículo.
C Ele sentou também. Ficou um tempo grande. Aí perguntou a única coisa que prestava.
A Sidnei, grosso no tom e mole por dentro|Ela ainda fala de mim?
M A Marlene foi no armário do salão, atrás das tintas, e trouxe um caderno escolar. A Jéssica tinha anotado ali todas as estrofes do Onofre que lembrava. Pra não esquecer e cantar pra filha.
A Sidnei, grosso no tom e mole por dentro|Última página: faltam as que eu dormia antes de ouvir. Por que isso está com você?
B Marlene, fala baixo e não desperdiça palavra|Porque ela pediu pra eu te entregar, no primeiro Natal fora. Naquele Natal você ainda ia rasgar. Eu esperei você prestar.
M Sete anos esperando o homem prestar. Que paciência, que ódio.
C Na véspera, o shopping fecha às seis. A Marlene ia "jantar na casa de uma cliente".
A Sidnei, grosso no tom e mole por dentro|Eu sei qual cliente. Me leva.
B Marlene, fala baixo e não desperdiça palavra|Eu não garanto porta aberta.
A Sidnei, grosso no tom e mole por dentro|Não precisa garantir.
B Marlene, fala baixo e não desperdiça palavra|E vai com a roupa de Papai Noel? É pra esconder a cara?
A Sidnei, grosso no tom e mole por dentro|É.
C Quem abriu foi a Alice.
B Alice, sete anos, mandona e doce|Mãe, o Noel veio consertar!
M E saiu correndo pra dentro. A Jéssica apareceu secando a mão num pano. Olhou a roupa, olhou a mãe atrás, e entendeu antes de ele abrir a boca.
B Jéssica, teimosa igual ao pai|Tira isso.
C Ele tirou o gorro, os óculos, puxou a barba, que levou junto metade da sobrancelha. Ela não chorou. Não abraçou.
B Jéssica, teimosa igual ao pai|O senhor veio porque ficou desempregado e está sozinho?
M Ele pensou em mentir, lembrou de quem estava atrás dele.
A Sidnei, grosso no tom e mole por dentro|Também. Eu precisei cair pra enxergar. É feio, mas é isso.
B Jéssica, teimosa igual ao pai|Então eu vou fechar a porta.
C E foi fechando.
P E então, a filha perdoa hoje?|Perdoa, é Natal|Não perdoa, oito anos é muito
M Pela fresta, ele fez a única coisa que sabia. Cantou. Desafinado, chorando, no corredor de um prédio sem reboco.
A Sidnei, grosso no tom e mole por dentro|O Onofre voltou, e o sapato não achou, bateu na porta da filha, falou que errou, errou, errou.
C A porta não fechou. Silêncio.
B Alice, sete anos, mandona e doce|Essa parte é nova!
C A Jéssica encostou a testa na madeira. E disse, sem olhar.
B Jéssica, teimosa igual ao pai|Rima pobre. Janta. Só janta. O resto o senhor vai ter que merecer, e demora.
M Eu aceito. É a melhor crítica que ele podia ganhar.
C Ela abriu o suficiente pra ele passar de lado. Ele entrou com meia sobrancelha.
A Sidnei, grosso no tom e mole por dentro|Onde é que fica a louça suja?
`],
["Um centavo", "Sombrio", `
C Essa aqui é pesada. Tem morte, tem mentira e tem uma decisão que eu não queria tomar no lugar de ninguém. Quem mandou foi a Sueli.
M Já estou abraçando a almofada.
C Sueli, quarenta e três anos, merendeira de escola municipal em Itaquera. Casada vinte anos com o Adailton, caminhoneiro, quarenta e sete.
C O Adailton era o tipo que todo mundo gostava. Trazia queijo de Minas, linguiça do Sul, contava piada.
B Adailton, caminhoneiro cheio de lábia|Minha patroa! Olha o queijo que eu trouxe. E a foto da Kauane continua no quebra-sol, viu?
A Sueli, fala simples e firme|E já vai sair de novo? Volta pro Natal, que o pernil não espera.
B Adailton, caminhoneiro cheio de lábia|Pelo seu pernil eu volto até a pé.
C Não fumava, não bebia na estrada. O que a Sueli não sabia é que ele tinha pegado dinheiro com agiota pra trocar o motor do caminhão. Devia noventa mil a um tal de Tonhão.
M Em março desse ano, três e meia da manhã, na Régis Bittencourt, altura de Miracatu, o caminhão dele sai da pista, bate no barranco e pega fogo.
M O corpo ficou irreconhecível. Identificaram pela aliança, com o nome dela gravado, pela carteira no porta-luvas protegido, e pela placa.
C O IML colheu amostra pro exame de DNA, mas a fila do laboratório passava de um ano. Com a placa, o manifesto dizendo que ele viajava sozinho, a aliança e a carteira, o juiz liberou o enterro antes do resultado.
M Isso já está me cheirando mal.
A Sueli, fala simples e firme|Eu enterrei um caixão lacrado. O pior foi não ver. A gente fica esperando a pessoa entrar pela porta.
C Três meses depois, sai o seguro de vida que a transportadora exigia pra liberar frete, feito no ano anterior: trezentos e oitenta mil reais. Ela nem lembrava.
B Kauane, filha de dezenove, fala enrolando|Mãe, eu achei uns papéis do pai. É um seguro.
M Achou. Sozinha. Sei.
C O Tonhão apareceu uma semana depois.
B Tonhão, agiota educado demais|Meus sentimentos, minha senhora. Homem bom. Uma pena. Eram noventa mil.
M A Sueli pagou os noventa na frente dele, chorando de ódio. O resto ficou numa aplicação. Ela continuou acordando cinco da manhã pra fazer arroz pra quatrocentas crianças, porque se parasse, endoidava.
C Dia três de dezembro, hora do recreio, o celular apita. Pix recebido. Um centavo. De uma Rosimeire Ferreira Lima.
B Rosimeire, direta e cansada|Seu marido fumava?
M Arrepiei até o dedão.
C Ela quase apagou a mensagem, achando que era golpe. Mas no laudo tinha um detalhe que passou batido: um isqueiro e restos de um maço de cigarro na cabine. O Adailton tinha asma. Reclamava até de incenso.
P Uma desconhecida manda isso por Pix. O que vocês fazem?|Responde e marca encontro|Bloqueia e não mexe no que está quieto
M Ela mandou um centavo de volta, escrevendo só: "Me liga." A Rosimeire ligou em dois minutos. Mulher de Registro, no Vale do Ribeira, trinta e oito anos, auxiliar de limpeza, três filhos.
B Rosimeire, direta e cansada|O meu marido, o Valdecir, sumiu na madrugada de dezessete de março. Procurei seu nome na internet e achei o acidente. Mesma madrugada. Todo mundo diz que o meu me largou.
A Sueli, fala simples e firme|E o que o seu marido tem a ver com o meu?
B Rosimeire, direta e cansada|Ele fazia bico de chapa, descarregando caminhão, e pedia carona num posto perto de Registro.
M O frentista daquela noite tinha sido transferido na mesma semana, e só voltou em novembro, cobrindo férias. A Rosimeire, que batia ponto no posto, mostrou o retrato do marido.
B Frentista, mineiro devagar|Uai, esse moço pediu pra eu tirar uma foto dele, pra mandar pra mulher. Saiu sem deixar o número. Deve estar aqui ainda, ó. Março.
C Na foto, o Valdecir sorrindo, fumando, com o pé no estribo de um caminhão. Na porta, pintado: "Patroa Sueli Fretes", e um número de telefone.
C O número era o da própria Sueli, que anotava os fretes do marido.
B Rosimeire, direta e cansada|Pus o número no banco como chave Pix, apareceu o seu nome inteiro. Aí mandei o centavo.
M Meu Deus. Meu Deus.
C A Sueli ampliou a foto e o chão sumiu. Era o caminhão dele. Então tinha duas pessoas naquela cabine. E um corpo só.
B Rosimeire, direta e cansada|Se o meu não voltou e a senhora enterrou um, quem é que a senhora enterrou?
M E se quem morreu foi o Valdecir, cadê o Adailton?
C A primeira coisa que a Sueli sentiu não foi medo. Foi alegria.
A Sueli, fala simples e firme|Uma alegria indecente: ele está vivo.
C Durou uns quatro segundos. Porque se estava vivo, tinha deixado ela enterrar outro e chorar nove meses.
M E o outro tem mulher e três filhos esperando.
C Naquela noite ela não dormiu. E começou a lembrar das coisas.
A Sueli, fala simples e firme|A Kauane, desempregada, apareceu com celular novo em agosto. Disse que era um bico de vender perfume.
A Sueli, fala simples e firme|A Kauane que achou o seguro. Que desde abril só falava ao telefone na laje. Que no enterro chorou de não parar em pé e um mês depois cantava no banho.
M A filha sabe. A filha sabe de tudo.
C A Sueli disse que preferia estar louca. Esperou a menina dormir e desbloqueou o celular com o dedo dela.
M Isso é cena de filme.
C Tinha um contato salvo como "Perfume Sul". A foto de perfil era um pôr do sol.
B Adailton, caminhoneiro cheio de lábia|Falta pouco, filha. Passa o Natal e você convence sua mãe a comprar o terreno no meu novo nome.
C E logo embaixo, um áudio. A voz.
B Adailton, caminhoneiro cheio de lábia|Come direito, Nanau.
M Ela ouviu o marido morto mandando a filha comer. Vomitou no tanque.
C Subindo a conversa, a história inteira. Ele não planejou o acidente. Cochilou no volante, o caminhão bateu, ele foi jogado pra fora pela porta. O Valdecir dormia na cama da cabine.
B Adailton, caminhoneiro cheio de lábia|O fogo começou pequeno, filha. Quando cheguei perto, já não dava.
C E aí pensou no Tonhão, no seguro, na dívida. Deixou a carteira no porta-luvas, jogou a aliança pra dentro da cabine e saiu andando pelo mato.
M Jogou a aliança. A aliança com o nome dela.
C Desde então morava em Joinville, trabalhando de ajudante, usando o documento do Valdecir, que tinha ficado na mochila no chão, fora do caminhão. Vivendo com o nome do homem que queimou.
P Ele diz que já não dava pra salvar. Vocês acreditam?|Acredito, foi desespero|Não, tem coisa pior aí
C A Sueli acordou a filha às quatro da manhã com o celular na mão. A menina não negou.
B Kauane, filha de dezenove, fala enrolando|Ele ligou em abril, mãe. Disse que o Tonhão ia matar a gente se ele voltasse. Disse que era pra proteger a senhora.
A Sueli, fala simples e firme|E por que não me contaram?
B Kauane, filha de dezenove, fala enrolando|Porque o pai falou que a senhora ia querer fazer o certo.
M Essa frase me destruiu. Esconderam dela porque ela é honesta.
C A Kauane tinha dezenove anos e um pai ressuscitado pedindo segredo. A Sueli ficou com mais raiva dele por isso do que por todo o resto.
M No dia seguinte, ela vai até Registro. Precisava olhar a Rosimeire na cara. Casa de dois cômodos, o filho menor de chinelo furado, e na parede uma camisa do Corinthians que era do Valdecir.
B Rosimeire, direta e cansada|Minha sogra cuspiu no chão quando eu disse que ele não era de sumir. Meu mais velho parou de falar o nome do pai. Eu só queria que meus meninos soubessem que ele não foi embora deles.
M A Sueli tinha quase trezentos mil numa aplicação e um marido vivo. Se falasse, perdia o dinheiro, o marido ia preso, e a filha podia responder junto. Se calasse, três crianças cresciam achando que o pai abandonou.
C Ela procurou uma defensora pública e contou como se fosse de uma amiga.
B Defensora, rápida e sem rodeio|Sua amiga precisa vir aqui antes de gastar mais um real.
M A amiga. Sempre a amiga.
C Aí veio o pedaço que mudou tudo. O celular velho da Rosimeire caiu num balde na própria manhã do acidente, antes de ela olhar qualquer coisa, e morreu.
B Rosimeire, direta e cansada|Guardei na gaveta e nunca mandei consertar. Se tivesse alguma coisa dele ali dentro, era despedida, e despedida eu não ia pagar pra ouvir.
M Depois de falar com a Sueli, a Rosimeire vendeu o botijão reserva, levou o aparelho num técnico, e lá estava um áudio. Três e trinta e seis da manhã. Barulho de estalo, tosse.
B Valdecir, voz no áudio, fraca e aflita|Rosi... minha perna prendeu... o motorista tá aqui fora... moço... moço, puxa...
C E a gravação acaba com a voz dele chamando.
B Valdecir, voz no áudio, fraca e aflita|Moço, não vai.
M Para tudo. Ele viu.
C Ele não saiu correndo depois que não dava mais. O homem estava vivo, preso, pedindo. E o Adailton foi.
A Sueli, fala simples e firme|Ouvi três vezes. Na terceira eu parei de ter marido.
P Faltam dias pro Natal e ele quer voltar escondido. O que ela faz?|Atrai ele pra casa e chama a polícia|Manda ele sumir e devolve o dinheiro
M Ela voltou na defensora com o áudio, e de lá foram as duas pra delegacia. Só depois pegou o celular da filha, com a permissão da menina, que ouviu a gravação e não conseguiu nem levantar. E escreveu pro Perfume Sul, como se fosse a filha.
A Sueli, fala simples e firme|Contei pra mãe. Ela chorou de alegria. Vem no Natal, de madrugada. Ela quer te ver.
B Adailton, caminhoneiro cheio de lábia|Te amo, filha. E a mãe, ainda faz aquele pernil?
M O pernil. O cara tem a cara de pau de pedir o pernil.
C Ela fez o pernil. Disse que não sabe por quê. Temperou chorando, assou, pôs a mesa com a toalha boa.
B Investigador, seco e cauteloso|Ele chegou, a senhora manda um ponto nesta conversa e se tranca no quarto. A viatura, sem pintura, fica a duas quadras, que na esquina ele reconhece de longe.
M A Kauane foi dormir na casa da madrinha. Uma e dez da manhã do dia vinte e cinco, gira uma chave na porta dos fundos. Ele ainda tinha a cópia do portãozinho da viela.
M Magro, barba, boné, o mesmo jeito de ficar numa perna só. Ele abraçou ela. E ela deixou, porque queria sentir uma última vez. O cheiro era o mesmo.
C Com o celular no bolso do avental, ela digitou o ponto. E não apertou enviar. Antes, queria ouvir da boca dele.
M Mulher, manda esse ponto, pelo amor de Deus.
C Sentaram. Ele comeu.
B Adailton, caminhoneiro cheio de lábia|Que saudade desse tempero. Vamos comprar o terreno, começar de novo. A gente merece, patroa.
A Sueli, fala simples e firme|O Valdecir merecia o quê?
C O garfo ficou no ar.
B Adailton, caminhoneiro cheio de lábia|Ele já tava morto, Sueli.
C Ela pôs o celular da filha do lado da travessa e apertou o play.
B Valdecir, voz no áudio, fraca e aflita|Moço, não vai.
C Ele ficou branco, depois cinza, depois chorou com a boca cheia.
B Adailton, caminhoneiro cheio de lábia|Eu tive medo. O fogo... eu tive medo.
A Sueli, fala simples e firme|Medo eu entendo. Você ter ido embora, um dia eu entendia. O seguro você foi buscar com calma.
M Sem gritar. Essa mulher é gigante.
C Ele levantou e olhou pra porta dos fundos. Ela tirou o celular do avental, na frente dele, e apertou enviar.
M Ele podia ganhar a viela. Olhou pra filha no porta-retrato, sentou de novo e ficou parado na frente do prato até a polícia entrar.
C Saiu dali algemado, antes de clarear. Está preso, respondendo pela morte do Valdecir e pelo golpe do seguro.
M E o resto do dinheiro?
C A Sueli devolveu o que restava do seguro e ainda deve os noventa mil, parcelados. A Kauane responde em liberdade e faz terapia no posto.
M A amostra guardada no IML foi comparada com o sangue dos filhos do Valdecir. Era ele. Foi enterrado em Registro com o próprio nome, e o filho mais velho carregou a foto na frente.
C A Sueli foi. Ficou no fundo. Na saída, a Rosimeire segurou a mão dela e não falou nada.
M E a aliança?
C Devolveram num saquinho, preta de fuligem. Ela escreveu o nome do presídio num envelope, pôs a aliança dentro, ia mandar.
A Sueli, fala simples e firme|Desisti no correio. Entrei na loja de ouro da esquina, vendi por quatrocentos e sessenta reais e comprei três pares de tênis.
`],
["Mil e duzentas coxinhas", "Traição e negócios", `
C Essa é da Tatiane, a Tati, trinta e sete anos, de Santo André. Dona da Delícias da Tati, uma fábrica de salgado que começou num fogão de quatro bocas.
M Respeito. Quem faz coxinha pra fora não tem medo de nada.
C A sócia é a Michele, trinta e cinco, amiga desde o balcão de uma lanchonete onde as duas ganhavam um salário e apanhavam de cliente. Meio a meio em tudo.
C E o Fabrício, marido da Tati, quarenta anos, ex-vendedor de plano de saúde, bonito, cheiroso, que entrou na firma pra fazer entrega.
B Fabrício, galã de escritório, fala macio|Entregador, não, amor. Diretor comercial. Já mandei fazer o cartão.
M De uma firma com três pessoas.
C A terceira é a Dona Cida, a ajudante, que enrolava risole e trouxe o maior cliente, o doutor Rômulo, porque a comadre dela passava roupa na casa dele.
C Na fachada, só o nome da Tati. A Michele nunca reclamou. Só uma vez, depois de umas cervejas.
B Michele, certinha e sem graça pra mentir|Devia chamar Duas Bocas. Eram duas passando aperto no começo.
M No começo de outubro, a Tati vai comprar uma masseira nova. Doze mil reais. A conta da empresa tem que ter uns sessenta. Tem treze.
A Tati, brava, prática e sem filtro|Michele, cadê o resto do dinheiro?
B Michele, certinha e sem graça pra mentir|É... imposto atrasado. Coisa do contador. Depois eu explico.
C Depois não explica.
B Dona Cida, fofoqueira sem maldade|Seu marido e a Michele ficaram de porta fechada no escritório ontem. Devia ser surpresa pra você, né?
M Dona Cida, a senhora jogou a granada e voltou a enrolar risole.
C A Tati começa a reparar. O Fabrício saía pra entregar e voltava sem cheiro de fritura.
A Tati, brava, prática e sem filtro|Quem entrega duzentas empadas volta fedendo a empada. Esse aqui volta cheirando a amadeirado importado.
M Os canhotos de um cliente vinham assinados com um coraçãozinho no lugar do pingo. E a Michele, que sempre almoçava com ela, agora almoçava trancada, escrevendo num caderno preto.
C Uma noite, o celular do Fabrício acende na pia.
B Mi, mensagem curta e impaciente|Não dá mais pra esconder dela. Ou você resolve ou eu resolvo.
M Pronto. Acabou. É a sócia.
C A Tati leu quatro vezes.
A Tati, brava, prática e sem filtro|A traição dele foi um soco. A dela foi como se me arrancassem um braço.
M A Michele segurou o cabelo dela quando ela perdeu um bebê. A Michele dormiu no chão do hospital.
M E o pior: a Tati tinha emprestado pra Michele o vestido do próprio casamento, pra ela usar no dia em que achasse alguém. Ficou olhando a capa no armário, com vontade de ir buscar de volta.
C Naquela noite o Fabrício chegou e fez massagem no pé dela.
B Fabrício, galã de escritório, fala macio|Tá cansadinha, né? Você devia passar a firma pro meu nome também. Pra te poupar.
M Com o pé dela na mão. Chuta. Chuta que está fácil.
A Tati, brava, prática e sem filtro|Vou pensar, meu amor. Aperta mais no calcanhar.
M Ela disse que foi a massagem mais nojenta e mais gostosa de fingir da vida.
P O que a Tati faz com essa mensagem?|Esfrega na cara dos dois agora|Finge que não viu e junta prova
C Ela juntou prova.
A Tati, brava, prática e sem filtro|Raiva quente queima a massa.
M Juntou os canhotos, o extrato da maquininha e a nota da gasolina. Toda terça de tarde, uma entrega só, pro mesmo endereço: doutor Rômulo, casa doze. O maior cliente, mil e pouco por semana.
A Tati, brava, prática e sem filtro|Dona Cida, a senhora conhece a casa doze, do doutor Rômulo?
B Dona Cida, fofoqueira sem maldade|Casa doze? Minha comadre diz que ali não tem festa desde o carnaval. O doutor vive de plantão, e terça a dona Priscila dispensa ela ao meio-dia.
A Tati, brava, prática e sem filtro|E a senhora nunca falou nada?
B Dona Cida, fofoqueira sem maldade|Pedido é pedido, minha filha. Quem confere pagamento é a Michele.
M A comadre da Dona Cida é o Ministério Público.
C Priscila. A que assinava com coraçãozinho. E se não tinha festa, cadê os salgados que a Tati fritava de madrugada? E quem pagava? E que mensagem era aquela?
M Ela abriu a gaveta do escritório com a chave reserva e pegou o caderno preto. Primeira página, letra da Michele: "Pedidos Rômulo. Conferir."
C Data por data. Quarenta e um mil em pedidos anotados como fiado, nunca pagos. Os salgados o Fabrício vendia por fora, pra um bar, e embolsava. E na firma constava que o doutor estava devendo.
M E o resto do caderno?
C Numa coluna do lado, outra coisa: perfume, um relógio, duas diárias num hotel em Campos do Jordão. Tudo no cartão da empresa. A Michele estava montando a prova contra ele fazia dois meses.
M Então ela é inocente! Michele, me perdoa!
C Calma. Vira a página. Na última folha tinha um rascunho de carta, riscado e reescrito.
B Michele, certinha e sem graça pra mentir|Tati, antes de te mostrar isso, preciso te contar uma coisa minha, de seis anos atrás.
C A Tati leu em pé. No aniversário da lanchonete antiga, ela já casada havia um ano, o Fabrício beijou a Michele no estoque. E a Michele correspondeu.
B Michele, certinha e sem graça pra mentir|Foi uma vez, durou um minuto, e eu me odeio há seis anos. Ele sabe que eu nunca tive coragem de contar e está usando isso.
M Ah, Michele. Puxa vida.
C Era isso que o Fabrício fazia no escritório de porta fechada.
B Fabrício, galã de escritório, fala macio|Conta dos quarenta mil que eu conto do beijo. Ela perde o marido e perde você no mesmo dia.
C E aquele "Mi" no celular não era a Michele. Era o nome que ele deu pro contato da Priscila Miranda, pra, se a esposa visse, achar que era assunto da firma.
M Quem escreveu "não dá mais pra esconder" foi a amante! A madame querendo oficializar com o entregador.
P A amiga traiu uma vez e escondeu seis anos. Tem perdão?|Tem, ela estava protegendo a Tati agora|Não tem, mentiu olhando no olho dela
M A Tati ligou a masseira vazia e ficou olhando o gancho girar. Disse que queria ser o tipo de mulher que entende na hora. Não foi.
C Quando a Michele chegou de manhã e viu o caderno em cima da bancada, nem tentou falar bonito.
B Michele, certinha e sem graça pra mentir|Eu beijei. Não vou dizer que foi só ele. Eu quis, por um minuto. Depois eu passei seis anos tentando ser a melhor amiga do mundo pra pagar.
A Tati, brava, prática e sem filtro|Então era pagamento? O hospital também?
B Michele, certinha e sem graça pra mentir|Eu sabia que essa pergunta ia vir. Por isso ensaiava a carta havia dois meses e nunca entregava. Não sei. Acho que um pouco. O resto era amor.
A Tati, brava, prática e sem filtro|Depois eu resolvo você. Primeiro a gente resolve ele.
C E ali mesmo, às seis da manhã, as duas abriram a massa e combinaram o que fazer, sem se olhar. Contaram pra Dona Cida, que ouviu e pensou.
B Dona Cida, fofoqueira sem maldade|Eu enrolo de graça, mas quero ver.
M Dona Cida merece sociedade.
C Agora presta atenção, que vem a parte boa. Dia vinte e três de dezembro, o Fabrício avisa.
B Fabrício, galã de escritório, fala macio|O doutor Rômulo pediu mil e duzentas coxinhas pra ceia. Capricha, hein, amor. Eu mesmo entrego.
C Mais um fiado pra ele vender no bar. A Michele liga pro doutor, no hospital.
B Michele, certinha e sem graça pra mentir|Doutor, é só pra confirmar o seu pedido de amanhã e o saldo de quarenta e um mil.
C Silêncio.
B Doutor Rômulo, cirurgião gelado|Que saldo? Eu não como fritura há três anos. Me mande o extrato.
C A Michele mandou datas e canhotos. O doutor pediu na portaria o caderno de entrada, com placa e hora, e o vídeo das últimas terças, que a câmera não guarda mais que isso.
M O cirurgião vai cortar alguém.
B Doutor Rômulo, cirurgião gelado|Entreguem a ceia. Eu pago essa. À vista. E quero que ele leve.
M No dia vinte e quatro de manhã, o Rômulo diz pra Priscila que está de plantão até meia-noite e dá de presente uma tarde no salão. Chama a família dele e a dela pras seis e esconde todo mundo na área gourmet, nos fundos.
C Oito da noite, o Fabrício chega no condomínio de camisa nova. A Priscila tinha avisado que a casa era deles e que já estava voltando. A Tati e a Michele vão atrás na Fiorino, com as outras caixas.
M A porta abre e é quem, meu Deus?
C O Rômulo, sorrindo. Leva o rapaz até os fundos. Sogra, cunhado, avó de noventa anos, todo mundo de copo na mão.
B Doutor Rômulo, cirurgião gelado|Fabrício! Entra! Eu queria que todo mundo conhecesse o homem que me fornece salgado há dez meses.
M Eu estou passando mal. Continua.
C Na televisão da área gourmet, em vez do especial de Natal, o vídeo da portaria das últimas três terças. Do lado, a foto do caderno: a mesma placa, entrada e saída, meses a fio.
B Avó de noventa anos, surda e animada|É o Fantástico?
C O Fabrício olhou pra trás e viu a Tati na porta, segurando uma bandeja. E teve a coragem.
B Fabrício, galã de escritório, fala macio|Amor, não é o que parece. A Michele armou. Pergunta pra ela do estoque.
M A sala inteira olhou pra Michele. Era a última carta dele. E a Tati, sem piscar.
A Tati, brava, prática e sem filtro|Do beijo de um minuto, seis anos atrás, que você começou? Já sei. Tem mais alguma coisa ou é só isso que você tinha?
M NOCAUTE. A mulher engoliu a dor e tirou a arma dele na frente de todo mundo.
C Não sobrou nada pra ele. Ficou parado com duzentas coxinhas no braço. A Priscila chegou quinze minutos depois, de escova, e tentou dizer que mal conhecia o rapaz. O Rômulo mostrou o canhoto. Coraçãozinho.
M O doutor não gritou. Entregou um envelope pra ela e outro pra ele. O dela era do advogado. O dele era a cópia do boletim de ocorrência, feito de tarde, por uso do nome do doutor numa dívida falsa.
B Sogra do doutor, finíssima e faminta|Com licença. As coxinhas estão incluídas no processo ou a gente pode comer?
M Podia, né. Coxinha não tem culpa.
C Na volta, ficou um silêncio pesado dentro da Fiorino.
B Michele, certinha e sem graça pra mentir|Obrigada por me defender.
A Tati, brava, prática e sem filtro|Não defendi você. Defendi a firma.
C Duas quadras depois.
A Tati, brava, prática e sem filtro|Tá. Um pouco.
P E a sociedade, acaba ou continua?|Acaba, cada uma pro seu lado|Continua, mas com regra nova
M Continuou. Com contrato em cartório, senha com as duas e uma cláusula que a Tati exigiu.
A Tati, brava, prática e sem filtro|Nunca mais segredo que envolva a outra. Se esconder, vende a parte por um real.
M A amizade, essa ela diz que ainda está no forno. Teve um mês em que só falavam de pedido e gás.
M Em março, a Michele ficou doente. A Tati apareceu com canja. E dormiu no chão.
A Tati, brava, prática e sem filtro|Toma isso logo, que sócia doente dá prejuízo.
M O divórcio saiu em abril. O Fabrício responde na justiça pelo desvio e hoje vende capinha de celular.
M No mesmo mês, a Michele devolveu o vestido de noiva, lavado.
A Tati, brava, prática e sem filtro|Fica. Vai que você arruma coisa melhor que a minha.
M E o doutor, sumiu?
C Virou cliente de verdade. De salgado assado, por causa do colesterol.
C Em junho, a Michele chega pra abrir a fábrica e tem um pintor na escada. Já dava pra ler o "Duas". Era a Tati, sem avisar ninguém.
B Michele, certinha e sem graça pra mentir|Tati... você escondeu de mim. Pela cláusula, vende a sua parte por um real. Toma a moeda.
C A Tati pegou a moeda, guardou no bolso do avental.
A Tati, brava, prática e sem filtro|Depois eu vejo isso. Agora para de chorar na calçada, que tem pedido.
B Dona Cida, fofoqueira sem maldade|Achei o nome indecente. Mas as encomendas dobraram.
`],
["Degustação", "Proibidão", `
C Esta chegou com um aviso.
A Camila, organizada, irônica e sincera|Eu sei que ele era noivo. Eu sei que ela me pagava. Podem xingar.
M Ih. Já separei o xingamento.
C Camila, trinta e dois anos, cerimonialista em Campinas. Fazia casamento dos outros e não conseguia manter um namoro de quatro meses. Tinha uma regra, colada dentro da agenda.
A Camila, organizada, irônica e sincera|Noivo não tem rosto. Não olho, não rio de piada, não mando áudio.
C Em maio, aparece a noiva dos sonhos. Lorena, vinte e nove, influenciadora de vida saudável, cento e oitenta mil seguidores.
B Lorena, voz doce de influenciadora|Amiga! Quero casar dia vinte e três de dezembro, numa fazenda, trezentos convidados. Tenho duzentos e dez mil e sinto que você é luz.
M A comissão da Camila: vinte e um mil. Exatamente o que faltava pra não devolver o apartamento.
M Ela estava com cinco parcelas atrasadas, depois de um ano ruim e de um sócio que sumiu com o sinal de duas noivas. A mãe, em Sumaré, achava que a filha estava rica.
C O noivo, Henrique, trinta e quatro, veterinário, filho de uma família que tem rede de agropecuária.
B Lorena, voz doce de influenciadora|O pai dele só liberou a festa depois que a gente assinou contrato de noivado em cartório. Quem trair, e der motivo pro outro romper, paga oitocentos mil e perde os presentes. Fofo, né?
M Quem assina um negócio desses?
C Assina quem nunca pensou em trair. Guardem a multa.
C Primeira reunião, o Henrique chega de botina suja.
B Henrique, veterinário calmo, fala sem enfeite|Desculpa a botina. Eu vim do parto de uma égua.
M A Lorena faz cara de nojo. A Camila aplicou a regra. Não olhou. Quer dizer, olhou o braço.
A Camila, organizada, irônica e sincera|Braço não é rosto.
M Advogada de si mesma.
C Primeira degustação de bem-casado, a Lorena manda mensagem em cima da hora.
B Lorena, voz doce de influenciadora|Não posso, vai você com ele.
C Na segunda degustação, do jantar:
B Lorena, voz doce de influenciadora|Enxaqueca. Vão vocês.
C Na escolha das flores:
B Lorena, voz doce de influenciadora|Gravação. Leva o Rique.
C Na prova de vinho, num sítio a uma hora dali:
B Lorena, voz doce de influenciadora|Não bebo álcool, né, amiga.
C E sempre, em todas, o fotógrafo que a própria Lorena contratou, um tal de Diguinho, "pra fazer os bastidores".
M Isso está estranho desde a enxaqueca.
C Foi na degustação do jantar que acabou a regra. O Henrique provou um risoto e fechou os olhos.
B Henrique, veterinário calmo, fala sem enfeite|Lembra a comida da minha mãe. Ela morreu quando eu tinha quinze, em dezembro. Marquei o casamento pra dezembro porque eu queria um dezembro bom.
A Camila, organizada, irônica e sincera|O meu pai foi embora num dia dois de dezembro. Desde então eu monto árvore atrasada, de raiva.
C Ele riu. Ela olhou o rosto. Acabou pra ela.
M Ele tinha uma cicatriz no queixo e um jeito de ouvir inclinando a cabeça, como quem escuta coração de cachorro. No carro, na volta, colocou um sertanejo antigo e cantou errado.
A Camila, organizada, irônica e sincera|Não é "coração". É "solidão".
B Henrique, veterinário calmo, fala sem enfeite|Coração.
C Cantou errado de novo, de propósito, só pra ela corrigir. Ela chegou em casa, arrancou o papel da agenda e colou de novo, com mais fita.
M Colar com mais fita não adianta, minha filha.
P Ela já percebeu que está gostando do noivo. E agora?|Passa o casamento pra outra cerimonialista|Aguenta firme, precisa dos vinte e um mil
C Ela tentou passar. Ligou pra Lorena inventando agenda cheia.
B Lorena, voz doce de influenciadora|Tem multa de trinta mil no contrato, linda. E eu conto pros meus cento e oitenta mil. Você não vai sair, Camila. Eu escolhi você.
M "Eu escolhi você." Guarda essa também, né?
C Guarda.
M Outubro, sítio do vinho. Chove de cair árvore e a estrada de terra fecha. O dono oferece dois quartos. O Diguinho, por coincidência, tinha ido embora meia hora antes, deixando "uma bolsa de equipamento" na varanda.
C Acaba a luz. Os dois na varanda, uma vela, uma garrafa aberta, a chuva fazendo parede.
B Henrique, veterinário calmo, fala sem enfeite|Eu não sei se quero casar.
A Camila, organizada, irônica e sincera|Eu sou cerimonialista, não terapeuta.
B Henrique, veterinário calmo, fala sem enfeite|Você é a única pessoa que me pergunta do que eu gosto.
C Ela falou que ia dormir. Levantou. A vela apagou. Os dois no escuro, muito perto, e ela sentindo a respiração dele na testa.
B Henrique, veterinário calmo, fala sem enfeite|Manda eu ir embora que eu vou.
C Ela escreveu no e-mail.
A Camila, organizada, irônica e sincera|Eu podia ter mandado. Três palavras. Fiquei calada e subi o rosto.
M Camila!
C O beijo foi demorado, com gosto de vinho e de coisa errada. Quando a mão dele achou a cintura dela, ela lembrou da multa, da noiva, da agenda. E se soltou.
A Camila, organizada, irônica e sincera|Sobe. Sozinho.
C Ele subiu. Ela ficou na varanda até clarear, com a bolsa de equipamento do lado. Uma bolsa com uma luzinha vermelha acesa. Ela achou que era bateria carregando.
M NÃO ERA BATERIA.
C No dia seguinte, o Henrique ligou.
B Henrique, veterinário calmo, fala sem enfeite|Vou contar tudo pra Lorena e desmanchar.
A Camila, organizada, irônica e sincera|Me dá uma semana. Eu não posso perder o contrato e o nome.
B Henrique, veterinário calmo, fala sem enfeite|Você está me pedindo pra mentir pra ela, pra você receber.
C E estava. Ela ouviu e não teve resposta.
M Três dias depois, chega um envelope na casa dela. Uma foto impressa. Os dois na varanda, boca com boca. Sem bilhete. Só um post-it: "Continue trabalhando."
P Quem mandou a foto?|A noiva, claro|O fotógrafo, querendo chantagem
C Ela apostou no fotógrafo. Ligou fingindo ser noiva atrás de orçamento, e ele marcou às quatro, num sobrado atrás da rodoviária.
B Diguinho, fotógrafo folgado, fala arrastado|Fechou, gata. Entra sem bater, que a campainha quebrou.
C Ela chegou uma hora antes, disposta a pagar o que não tinha, e já na escada ouviu risada. Era a Lorena, a mulher da enxaqueca, do suco verde e do "não bebo álcool", de roupão, tomando espumante no gargalo, no colo do Diguinho.
M A SUCO VERDE!
C Parada no degrau, ela ligou o gravador do celular.
B Lorena, voz doce de influenciadora|Mais uma foto dos dois na semana do casamento, e ele paga. Oitocentos, amor. A gente abre o seu estúdio em Portugal.
B Diguinho, fotógrafo folgado, fala arrastado|E a do sítio, gata?
C A Lorena nem pensou.
B Lorena, voz doce de influenciadora|Ficou escura, ele vai jurar que é montagem. Preciso de outra, clara, na semana do casamento, com os presentes já lá em casa.
C A Camila não respirava.
B Diguinho, fotógrafo folgado, fala arrastado|E se o cara não se interessasse por ela?
B Lorena, voz doce de influenciadora|Impossível. Eu pesquisei um mês. Pai que abandonou, sozinha, endividada, e o Rique adora consertar bicho machucado.
C Ela escreveu no e-mail.
A Camila, organizada, irônica e sincera|Essa frase doeu mais que a foto. Eu não fui contratada. Fui escolhida como isca.
M Que mulher perversa. E inteligente, infelizmente.
C Cada degustação, cada enxaqueca, o sítio na semana de temporal. Tudo agenda da noiva. E o post-it era dela: a isca precisava continuar trabalhando, perto dele, até sair a segunda foto.
C Ficou seis minutos sem respirar. Na descida, o degrau rangeu. Saiu correndo de sandália.
M Pronto, está salva!
C Aí veio a parte que ninguém gosta. O áudio salvava o Henrique e afundava ela: provava o golpe, mas a foto do beijo era verdadeira.
M Pelo contrato, o beijo também era traição. Se a foto aparecesse, ele pagava. Se ela contasse, o nome dela de cerimonialista acabava. E ela ainda pensou: se o Henrique ouvir que ela era isca, vai achar que ela sabia?
C Ele achou. Ela mostrou o áudio na clínica, de madrugada, ele de avental, um cachorro operado dormindo na maca. Ouviu até o fim.
B Henrique, veterinário calmo, fala sem enfeite|Você pediu uma semana. Era pra quê?
M Ai. Faz sentido ele desconfiar.
A Camila, organizada, irônica e sincera|Pro dinheiro. Eu escolhi o dinheiro naquele dia. Hoje eu estou aqui sem ele.
B Henrique, veterinário calmo, fala sem enfeite|Obrigado pelo áudio. Deixa que eu abro a porta pra você.
M Muito educado. Daí até dezembro, nada. Nenhuma mensagem dele. E o casamento não foi cancelado. Ela mandou uma mensagem só.
A Camila, organizada, irônica e sincera|Não precisa me perdoar, mas não casa com ela.
M Os dois risquinhos ficaram azuis. Mais nada. E ficou a dúvida roendo: ele não acreditou no áudio, ou acreditou e ia casar assim mesmo pra não pagar?
C A Lorena postando contagem regressiva. A Camila organizando mesa, chorando em cima do mapa de assentos. Na última semana, chega o pedido.
B Lorena, voz doce de influenciadora|Amiga, faz o Rique provar o bolo com você, sozinhos, na despensa da fazenda.
M Precisava da foto da véspera.
P A Camila entra na armadilha ou não?|Não vai, inventa doença|Vai, e avisa o Henrique
C Ela não foi nem avisou. Mandou a Dona Zezé, a boleira, sessenta e sete anos, levar o bolo na despensa. O Diguinho fez quarenta fotos escondido de um veterinário comendo glacê ao lado de uma senhora de touca.
M A foto de traição mais triste do Brasil.
C Vinte e três de dezembro. Fazenda lotada, violino, a noiva entra chorando na hora certa, virando o rosto pro melhor ângulo. O juiz de paz pergunta. O Henrique pede o microfone.
B Henrique, veterinário calmo, fala sem enfeite|Antes do sim, eu quero mostrar uma homenagem pra minha noiva.
C A Camila olhou o roteiro. Não tinha homenagem nenhuma. E o telão era responsabilidade dela.
B Técnico de som, sussurrando apavorado|Chefe, o noivo me entregou o pen drive hoje cedo.
C Apaga a luz do salão e sai nas caixas, altíssimo.
B Lorena, voz doce de influenciadora|Mais uma foto dos dois, e ele paga. Oitocentos, amor.
M SOLTA O SOM.
B Lorena, voz doce de influenciadora|É montagem! Gente, é montagem!
C O Diguinho tentou sair pela cozinha e a Dona Zezé fechou a porta com o quadril. Aí a noiva jogou a última: levantou o celular com a foto da varanda.
B Lorena, voz doce de influenciadora|E ele? Ele me traiu com a organizadora! Paga a multa!
C Trezentas cabeças viraram pra Camila, de fone no ouvido e prancheta.
B Henrique, veterinário calmo, fala sem enfeite|Beijei. É verdade. Devia ter terminado antes de beijar, e eu fui covarde. Meu advogado diz que uma multa não vale pra quem armou a situação. Se ele estiver errado, eu pago. Casado é que eu não saio daqui.
M Homem que assume em público, gente. Isso existe?
C A Camila tirou o fone, entregou a prancheta pra assistente e saiu.
A Camila, organizada, irônica e sincera|Trezentas pessoas filmando. Eu não vou virar final de novela.
M Sentou no para-choque de uma van, no estacionamento, fazendo conta: vinte e um mil, o apartamento, o nome. Aí ouviu botina no cascalho. Ele parou na frente dela, de terno e botina suja.
B Henrique, veterinário calmo, fala sem enfeite|Fiquei dois meses mudo porque o advogado mandou. Qualquer mensagem minha pra você, ela usava como prova de caso, e não podia desconfiar que eu sabia. E não cancelei antes porque ela ia soltar a foto e contar do jeito dela. Eu quis que contasse do começo.
C A Camila não levantou a cabeça.
A Camila, organizada, irônica e sincera|E quando foi que você acreditou em mim?
B Henrique, veterinário calmo, fala sem enfeite|Na despensa. Fui de propósito, pra ver se você ia aparecer. A Dona Zezé entrou com o bolo, eu perguntei de você, e ela disse que você falou que lá não entrava. Quem está no golpe vai.
M Então foi o que ela deixou de fazer.
B Henrique, veterinário calmo, fala sem enfeite|Eu ainda fico com medo. Você continua escolhendo o dinheiro?
C Ela pensou antes de responder.
A Camila, organizada, irônica e sincera|Hoje não. Mas você acabou de largar uma noiva no microfone, e eu não vou ser o que vem no susto.
M Ele sentou do lado, inclinou a cabeça daquele jeito e não tentou beijar.
B Henrique, veterinário calmo, fala sem enfeite|E quando não for susto?
A Camila, organizada, irônica e sincera|Você vai saber contar até um ano.
M A conta veio antes. O vídeo rodou, duas noivas cancelaram, ela entregou o apartamento e voltou pra casa da mãe em Sumaré. Os vinte e um mil, nunca viu.
C Arrumou emprego montando cardápio num buffet de bairro. Ganhava um terço, dormia a noite inteira. A justiça levou oito meses e decidiu que quem arma a traição não cobra multa.
M E a Suco Verde?
C Devolveu presente por presente e hoje vende curso de "relações transparentes".
M Curso. Claro que tem curso.
C Vinte e três de dezembro do ano seguinte, a mãe grita do portão.
B Mãe da Camila, grita tudo do portão|Camila! Tem um rapaz aqui com um bicho!
M Era ele, de botina suja, com um filhote numa caixa de sapato.
B Henrique, veterinário calmo, fala sem enfeite|Deu um ano. Já dá pra dizer que não foi susto?
C Ela demorou de propósito.
A Camila, organizada, irônica e sincera|Você ainda desconfia de mim?
B Henrique, veterinário calmo, fala sem enfeite|De vez em quando. E prefiro desconfiar perto do que ter certeza longe.
A Camila, organizada, irônica e sincera|Então entra, que a árvore está atrasada.
C E não era de raiva. Era a primeira vez que ela esperava alguém pra montar. No fim do e-mail ela escreveu: "Agora pode xingar."
M Xingo pela semana que você pediu. Pelo resto, não consigo.
`],
["CPF na nota?", "Babado de família", `
C Pra fechar, uma da Adriana, quarenta e cinco anos, auxiliar de contabilidade em São Bernardo. Mulher que confere troco e extrato.
M Essa ninguém engana.
C Casada há dezenove anos com o Nelson, cinquenta e dois, que tem uma loja de material elétrico herdada do pai, o finado Seu Arlindo.
C Morando no sobrado de cima, a sogra. Dona Odete, setenta e três anos, viúva há três, terço na mão, coque preso.
B Dona Odete, beata de língua afiada|Essa saia da vizinha está um palmo acima do que Deus permite.
M Toda família tem a sua Odete.
C Um sábado de novembro, a Adriana senta pra conferir os créditos da Nota Fiscal Paulista, que ela junta pra pagar o IPVA.
A Adriana, contadora, fala em tom de auditoria|Motel Lua de Prata, Via Anchieta. Cento e sessenta e oito reais. No meu CPF?
C Aí desce a tela. Outra. Outra. Onze notas desde julho. Sempre quinta-feira, sempre de tarde. Suíte com hidro.
M Onze! Alguém está vivendo a sua melhor vida com o seu CPF.
C Quinta à tarde ela está no escritório, com crachá e ar-condicionado. Então não é ela. E quem sabe o CPF dela de cor?
B Nelson, lojista bonachão que se enrola|Põe o seu CPF, Dri, que o seu junta mais ponto. E quinta à tarde eu vou no fornecedor, não me espera.
A Adriana, contadora, fala em tom de auditoria|Fornecedor. Sei. Eu não vou chorar. Eu vou abrir uma planilha.
M A vingança vem em colunas.
C Cruzou as datas. Em nove das onze quintas, o Nelson tinha nota de fornecedor. Só que nota se pega de manhã, e a tarde fica livre.
C E tinha os outros sinais. A loja devendo, ele de cabeça baixa, sem procurar ela havia meses, e o celular virado pra baixo. Ela ligou pra melhor amiga.
B Solange, amiga escandalosa e prática|Motel com hidro numa quinta? Amiga, isso é amor, não é pulada de cerca. Pior ainda.
P Onze notas de motel no CPF dela. O que fazer?|Jogar a planilha na cara do Nelson|Ir numa quinta até a porta do motel
M Na quinta seguinte ela pediu a tarde, alugou a Solange e o carro da Solange, e estacionaram num posto em frente, dividindo um pacote de biscoito.
B Solange, amiga escandalosa e prática|Uma e cinquenta e nada do carro dele. Opa, parou um táxi. Desceu uma de óculos escuros enormes, lenço na cabeça e vestido vermelho. Coragem dessa senhora, de vermelho, duas da tarde.
C A mulher abaixa pra pagar o motorista e a Adriana vê o sapato. Ortopédico. Bege.
A Adriana, contadora, fala em tom de auditoria|Esse sapato eu comprei. No Dia das Mães.
M NÃO.
C Cabelo solto, grisalho, até o meio das costas. A mulher do coque. A fiscal de saia.
M A DONA ODETE NA HIDRO!
C A Adriana engasgou com o biscoito. E logo atrás encosta uma picape velha, e desce um senhor alto, de chapéu, camisa engomada e um ramo de flor de quintal.
M Seu Jurandir. Setenta e quatro anos, dono do açougue da esquina, viúvo, canhoto, o homem mais discreto do bairro. E a Dona Odete há quarenta anos não comprava carne nele. Ela sempre dizia.
B Dona Odete, beata de língua afiada|Naquele açougue eu não entro. É sujo.
M Na porta, ele tirou o chapéu pra ela. Ela ajeitou a gola dele.
A Adriana, contadora, fala em tom de auditoria|Foi a gola que entregou. Aquilo não era coisa de um mês.
C Ficaram no posto até as cinco.
B Solange, amiga escandalosa e prática|Quero ir embora. Não, fico. Quero ir. Não, preciso ver a cara da véia na saída.
C Saiu rindo. A Adriana em dezenove anos nunca tinha visto os dentes de baixo da sogra.
M Rindo de mostrar os dentes. Isso é hidro e afeto.
P A sogra santinha tem um caso. A Adriana conta pro Nelson?|Conta, ele tem direito de saber|Não conta, a velha que seja feliz
M Antes de decidir, ela subiu o sobrado com um bolo.
A Adriana, contadora, fala em tom de auditoria|Dona Odete, a senhora sabe que nota fiscal com CPF aparece na internet?
C A velha pousou a xícara devagar.
B Dona Odete, beata de língua afiada|Aparece o quê?
A Adriana, contadora, fala em tom de auditoria|O lugar, o valor e o dia. A suíte não aparece. A suíte é dedução minha.
B Dona Odete, beata de língua afiada|Aquela menina do balcão pergunta CPF na nota e eu respondo no automático. Decorei o seu no mercado.
M Entregue pelo programa de fidelidade do governo.
C A Adriana esperava choro, vergonha. Veio uma mulher de setenta e três anos levantando o queixo.
B Dona Odete, beata de língua afiada|Eu passei cinquenta anos casada com um homem que nunca perguntou se eu estava com frio. Três anos de luto por educação. Acabou a minha educação.
B Dona Odete, beata de língua afiada|O Arlindo conferia o hodômetro, escondia o dinheiro, me chamava de burra na frente do filho. O coque foi ele que mandou. Com o Jurandir eu solto o cabelo. Ele penteia.
M Pronto, virei torcida organizada.
A Adriana, contadora, fala em tom de auditoria|E de onde a senhora tirou o Jurandir?
B Dona Odete, beata de língua afiada|Mil novecentos e setenta e três. A gente queria casar.
M O pai da Odete devia dinheiro pro pai do Arlindo. Ela casou em junho daquele ano pra pagar a conta. O Jurandir foi pra Goiás, voltou dez anos depois, casado, abriu o açougue e só ficou viúvo agora.
M A Adriana prometeu guardar segredo. Desceu a escada leve. Na metade, começou a fazer conta.
A Adriana, contadora, fala em tom de auditoria|Casamento em junho de setenta e três. O Nelson nasceu em fevereiro de setenta e quatro. Oito meses. Prematuro, a família sempre disse. Prematuro de quatro quilos e cem.
M ADRIANA, PARA DE CONTAR.
C Ela se agarrou no corrimão e começou a ver.
A Adriana, contadora, fala em tom de auditoria|O Nelson é canhoto, e na família do Arlindo todo mundo é destro. Tem um e oitenta e seis, e o Arlindo batia no ombro dele. E aquela orelha de abano, só do lado esquerdo...
M Exatamente o lado em que o Seu Jurandir usa o chapéu enterrado. E o churrasco: o Nelson, que vende fio elétrico, desossa uma costela em cinco minutos.
C No último churrasco, a Adriana perguntou onde ele aprendeu.
B Nelson, lojista bonachão que se enrola|Sei lá, Dri. Nunca aprendi. A faca vai sozinha.
M A genética desossando na frente de todo mundo.
C Ela subiu de novo.
A Adriana, contadora, fala em tom de auditoria|Quatro e cem, Dona Odete?
M A sogra ficou muito tempo calada. Depois abriu a caixa de costura e tirou uma foto de um rapaz magro, chapéu, mão esquerda segurando um picolé. Era o Jurandir aos vinte e um, mas era o Nelson.
B Dona Odete, beata de língua afiada|O Jurandir não sabe. Ou nunca me perguntou pra eu não ter que mentir. E o Arlindo desconfiava. Por isso o menino apanhou mais que precisava.
M Aqui a Adriana disse que a graça acabou. Porque o marido dela passou a vida tentando agradar um homem que olhava pra ele com raiva, sem saber por quê.
C Ela lembrou do aniversário de quarenta do Nelson, em que o Arlindo levantou o copo e disse: "Parabéns, apesar de tudo." E ninguém perguntou tudo o quê.
C Até hoje o Nelson repete uma coisa.
B Nelson, lojista bonachão que se enrola|Eu queria que o meu pai tivesse tido orgulho de mim uma vez.
M Ai. Agora não é mais fofoca. É a vida do homem.
P A Adriana guarda ou conta que o pai dele pode ser outro?|Conta, ele sofreu a vida inteira|Não conta, o segredo é da Odete
C Ela deu prazo.
A Adriana, contadora, fala em tom de auditoria|A senhora conta até o Natal. Se não contar, eu conto, porque eu não durmo do lado dele sabendo disso.
B Dona Odete, beata de língua afiada|Cobra! ... Desculpa, minha filha. A gente pode ensaiar?
C Ensaiaram três quintas-feiras. Sem motel.
M Sacrifício enorme.
C Só que o Nelson não é bobo de todo. Viu a mãe cochichando com a mulher, viu a mulher abrindo planilha chamada "Lua de Prata" e fechando quando ele chegava. Pensou o quê? Que a Adriana estava com outro.
C Dia vinte e quatro, meia hora antes da ceia, ele entra na cozinha com o notebook na mão, tremendo.
B Nelson, lojista bonachão que se enrola|Onze vezes, Adriana. Com hidro.
M Sobrou pra inocente!
C Na sala, os filhos, um cunhado, a Solange e o peru.
B Nelson, lojista bonachão que se enrola|Dezenove anos não mereciam isso! Dezenove anos, Dri!
M A Adriana olhou pra sogra. A sogra olhou pro teto.
A Adriana, contadora, fala em tom de auditoria|Odete, eu te amo, mas eu não vou morrer adúltera no Natal.
C A Dona Odete soltou o coque. Na mesa. Grampo por grampo.
B Dona Odete, beata de língua afiada|Fui eu.
C Silêncio. O neto de dezessete anos cuspiu o refrigerante.
B Nelson, lojista bonachão que se enrola|A senhora? Na idade da senhora? Com quem?
C A campainha tocou. A Odete tinha convidado o Jurandir escondido, pra apresentar como vizinho viúvo sem ceia. Era ele, com quatro quilos de costela embaixo do braço.
B Nelson, lojista bonachão que se enrola|Na casa do meu pai, mãe? Na cadeira do meu pai?
M Foi puxar a cadeira. O Jurandir foi segurar. Os dois com a mão esquerda. Os dois de queixo pra frente, a mesma ruga na testa. A mesa inteira viu. Até o cunhado, que não vê nada.
B Solange, amiga escandalosa e prática|Gente, é o mesmo homem em duas versões.
C O Jurandir olhou pro Nelson, depois pra Odete.
B Seu Jurandir, açougueiro manso, de poucas palavras|Odete... em que mês ele nasceu?
B Dona Odete, beata de língua afiada|Fevereiro.
C O velho foi escorregando pela parede, contando nos dedos, e chorou de boca aberta, ainda abraçado na costela.
B Seu Jurandir, açougueiro manso, de poucas palavras|Eu vi esse menino passar na porta do açougue por dez anos. Eu dava um pedaço de linguiça pra ele.
C O Nelson ficou quieto. Ele lembrava. O moço da linguiça, que perguntava da escola. O único adulto que perguntava.
M Não faz isso comigo.
C Ele pegou a chave e saiu. A Adriana foi atrás e achou ele sentado na calçada da loja.
B Nelson, lojista bonachão que se enrola|Todo mundo me fez de trouxa.
A Adriana, contadora, fala em tom de auditoria|Eu também fiz isso, por três semanas. Me desculpa.
C E não explicou mais nada.
B Nelson, lojista bonachão que se enrola|Cinquenta e dois anos, Dri. Eu fiz loja que eu não queria, torci pra time que eu não queria, pra ver se o velho gostava.
C Ele ficou olhando a própria mão.
B Nelson, lojista bonachão que se enrola|Se for verdade, o outro não me odiava por minha causa.
A Adriana, contadora, fala em tom de auditoria|Não era por sua causa nem se for mentira.
C Voltaram quinze pra meia-noite. O Nelson entrou, não olhou pra mãe, parou na frente do velho.
B Nelson, lojista bonachão que se enrola|O senhor corta essa costela ou vai só ficar abraçado nela?
M O Jurandir levantou, pegou a faca. O Nelson pegou outra. Cortaram um de cada lado, sem falar nada, numa velocidade que dava medo.
C O exame saiu em janeiro. Noventa e nove vírgula noventa e nove. O Nelson ainda não chama de pai. Chama de Seu Juca.
B Nelson, lojista bonachão que se enrola|Dri, é quinta, estou indo pro açougue aprender o nome dos cortes que eu já sei fazer. Desta vez avisei.
M E a Dona Odete?
C Casa em maio, de vermelho. Pediu pra Adriana fazer a lista de presentes.
M E quando a moça da loja perguntou se queria CPF na nota, a Adriana disse que não.
`],
["Quarta no Hotel Ipê", "Pego no flagra", `
C Quem escreveu foi a Denise, quarenta e quatro anos, professora de inglês em Santo Amaro. Ela avisa que desta vez não é a mocinha da história.
M Adoro quando já chega confessando.
M Casada há dezesseis anos com o Márcio, dono de uma loja de autopeças que começou pequena e hoje tem doze funcionários e galpão próprio.
M A loja que a Denise ajudou a levantar, fazendo a contabilidade na mesa da cozinha.
C Os dois não brigavam. Também não conversavam. Dividiam boleto, controle remoto e um colchão com um vale no meio.
B Márcio, dono de autopeças, sempre com pressa|Dri, assina essa atualização de cadastro da loja pra mim. É coisa do contador. É só onde está o xis.
A Denise, professora de inglês, prática e irônica|Deixa aí que depois eu leio.
B Márcio, dono de autopeças, sempre com pressa|Não precisa ler, é cadastro.
A Denise, professora de inglês, prática e irônica|Eu leio até bula, Márcio. Deixa aí.
C Ela enfiou o papel na bolsa, esqueceu, e uma semana depois anotou a lista do mercado no verso.
M Guarda essa lista de mercado.
M Em setembro, chega a fatura do cartão. Toda quarta, três e pouco da tarde, o estacionamento do Hotel Ipê, na Vila Olímpia.
A Denise, professora de inglês, prática e irônica|Toda quarta. Quarta ele diz que vai no distribuidor, em Guarulhos. Guarulhos não mudou pra Vila Olímpia.
M Aí ela fez o que todo mundo faz e jura que não faz. Revistou os bolsos da jaqueta.
C Um cartãozinho dobrado, letra de mulher. Só três coisas.
A Denise, professora de inglês, prática e irônica|"Paula. Quarta, quinze horas. Trazer a matrícula."
M Matrícula de quê, gente?
M Ela pensou em academia. O Márcio andava falando em emagrecer, tinha cortado o pão e comprado duas camisas.
A Denise, professora de inglês, prática e irônica|Homem que compra camisa e corta pão não está indo pra Guarulhos.
M Ela achou uma Paula curtindo as fotos da loja. Paula Azevedo, trinta e nove, perfil fechado, foto de óculos escuros numa praia.
M Numa foto antiga, aberta, ela aparece num aniversário abraçada com um homem. A legenda entregava o nome: Sérgio.
A Denise, professora de inglês, prática e irônica|Boa tarde, o senhor não me conhece. Acho que a sua esposa e o meu marido se encontram toda quarta no Hotel Ipê.
M Jogou a bomba e ficou olhando a tela.
C Ele visualizou e sumiu por duas horas. Depois respondeu.
B Sérgio, engenheiro calmo, fala pausado|Quarta ela desliga o celular das três às cinco. Onde a gente se vê?
C Marcaram numa padaria longe das duas casas. Ela chegou com a fatura impressa e o cartão num saquinho.
M Saquinho de prova. Essa mulher vê série.
M Sérgio, quarenta e cinco anos, engenheiro de obra, barba grisalha, antebraço queimado de sol e uma tristeza muito educada.
B Sérgio, engenheiro calmo, fala pausado|A Paula não fala de trabalho em casa. Nem de nada, ultimamente. Faz um ano que eu janto com a televisão.
A Denise, professora de inglês, prática e irônica|O meu fala. Fala de amortecedor até eu pedir pelo amor de Deus.
C Ele riu. Ela percebeu que fazia tempo que não fazia um homem rir.
M Perigo. Perigo de barba grisalha.
B Sérgio, engenheiro calmo, fala pausado|E se for isso mesmo, o que a senhora vai fazer?
A Denise, professora de inglês, prática e irônica|Primeiro, parar de me chamar de senhora.
C Na semana seguinte se viram de novo, pra comparar datas. Batiam todas.
M Na outra, pra comparar de novo o que já estava comparado.
M Na terceira, nem levaram papel. Ele contou da mãe que ficou em Minas. Ela contou que queria ter feito intercâmbio e fez um balancete.
B Sérgio, engenheiro calmo, fala pausado|Você fala inglês o dia inteiro e nunca foi?
A Denise, professora de inglês, prática e irônica|Nunca. Eu ensino a pedir informação em Londres e me perco no Terminal Santo Amaro.
C Na saída choveu. Debaixo do toldo ele ajeitou uma mecha molhada do rosto dela e demorou pra tirar a mão.
M Demorou quanto?
M O suficiente pra ela escrever que pensou naquele polegar a semana inteira, inclusive dando aula de verbo irregular.
P Os dois ainda não têm prova nenhuma. O que a Denise faz?|Para por aí e confronta o marido|Continua investigando junto com o Sérgio
M Continuou investigando. Com um empenho nunca visto.
A Denise, professora de inglês, prática e irônica|Tive uma ideia. A gente pega um quarto no Ipê na quarta. Do segundo andar dá pra ver a entrada.
B Sérgio, engenheiro calmo, fala pausado|Um quarto. Pra olhar a entrada.
A Denise, professora de inglês, prática e irônica|Pra olhar a entrada.
B Sérgio, engenheiro calmo, fala pausado|Denise, você sabe que dá pra ver a entrada da calçada, né?
C Ela sabia. Ele também. Marcaram o quarto.
M De lingerie nova pra olhar uma entrada.
C Quarta, duas e meia. Quarto duzentos e sete, cortina pesada, cheiro de sabonete de hotel. Ela encostou na janela e ficou de vigia uns quatro minutos.
M Um recorde de profissionalismo.
M Sérgio parou atrás dela. Não encostou. Perguntou baixo, perto da orelha, se ela queria que ele se afastasse.
A Denise, professora de inglês, prática e irônica|Não.
C Ela se virou. O beijo foi de quem estava com fome havia muito tempo, e a mão dele nas costas dela fez a lista de chamada inteira sumir da cabeça.
M E a janela?
C Ninguém sabe o que passou naquela janela. A Denise fecha a cortina aqui e a gente respeita.
C Cinco e dez. Saíram pelo elevador com o cabelo molhado, ela rindo, a mão dele na cintura dela.
M Ai, o cabelo molhado.
C A porta abre no térreo. Na frente, de pasta na mão, saindo da sala de reunião do hotel: Márcio e Paula.
M NA BOTIJA! Mas na botija errada!
B Márcio, dono de autopeças, sempre com pressa|Denise?
B Paula, advogada seca e precisa|Sérgio?
C Ninguém ali estava de cabelo molhado além dos dois.
B Márcio, dono de autopeças, sempre com pressa|Você... com esse cara? Num hotel?
A Denise, professora de inglês, prática e irônica|E você, toda quarta, fazendo o quê, Márcio?
B Paula, advogada seca e precisa|Reunião. Na sala de reunião. Com ata.
M Com ata. Acabou.
C A Paula era advogada de família. Atendia o Márcio no hotel porque o escritório dela fica em cima do banco onde os funcionários dele vão todo dia, e ele não queria ser visto.
B Paula, advogada seca e precisa|O seu marido é meu cliente desde agosto. Eu não posso dizer mais que isso. E pelo visto o meu tem mais tempo livre do que eu imaginava.
B Sérgio, engenheiro calmo, fala pausado|Você nunca perguntou o que eu fazia com ele.
C Ela olhou pro marido um tempo comprido, fechou a pasta e foi embora sem bater porta nenhuma.
B Márcio, dono de autopeças, sempre com pressa|Acabou, Denise. Depois disso aqui, você sai com uma mala. Loja, casa, galpão, esquece.
C E o pior é que ela acreditou. Voltou pra casa achando que tinha jogado fora dezesseis anos de trabalho numa tarde.
M Mandou mensagem pro Sérgio?
C Mandou. Ele respondeu que precisava conversar com a mulher dele antes. Ela achou justo e chorou mesmo assim.
M E a matrícula, gente? A matrícula do cartão?
M É o que a Rosana perguntou, uma amiga de faculdade que ela procurou no dia seguinte, morrendo de vergonha.
B Rosana, amiga da faculdade, hoje advogada, sem rodeio|Matrícula, Denise. Pensa como gente adulta. Advogado de família pede matrícula de quê?
A Denise, professora de inglês, prática e irônica|De imóvel.
B Rosana, amiga da faculdade, hoje advogada, sem rodeio|Do galpão. E esse papel do cadastro da loja que ele queria que você assinasse sem ler, cadê?
C Estava na bolsa. Atrás, escrito de caneta: arroz, detergente, dois quilos de coxa.
M A LISTA!
M Na frente, a autorização da esposa pra passar o galpão e a parte dele na loja pro irmão do Márcio. Faltando só a assinatura dela.
B Rosana, amiga da faculdade, hoje advogada, sem rodeio|Ele ia esvaziar a loja primeiro e pedir o divórcio depois. Você ia dividir um sofá e um micro-ondas.
A Denise, professora de inglês, prática e irônica|Mas eu traí. Eu fui pega saindo de um quarto.
B Rosana, amiga da faculdade, hoje advogada, sem rodeio|E daí? Traição não tira a metade de ninguém na partilha. Esconder patrimônio é que dá problema.
M Aula de graça no meio da fofoca.
C A Denise ficou olhando a lista de mercado como quem olha bilhete premiado. Não tinha sido esperteza. Tinha sido preguiça de ler.
P A Denise conta pro Márcio que o papel está com ela?|Conta agora e esfrega na cara|Fica quieta e deixa ele se enrolar na frente do juiz
M Ela ficou quieta. Contratou a Rosana e esperou dois meses.
C Na audiência, o advogado dele falou em abandono moral e em hotel, com muita tristeza na voz. E entregou uma lista de bens sem galpão.
B Rosana, amiga da faculdade, hoje advogada, sem rodeio|Doutor, antes de continuar, a gente gostaria de juntar um documento. Frente e verso.
M Verso com coxa!
B Márcio, dono de autopeças, sempre com pressa|De onde saiu isso?
A Denise, professora de inglês, prática e irônica|Da minha bolsa, onde você mandou não precisar ler.
C O juiz mandou bloquear qualquer transferência do galpão e da loja. A partilha foi meio a meio.
M E o Sérgio?
C Separou. Sem escândalo. A Paula ficou com o apartamento e ele com o sofá de um amigo.
M Em julho, a Denise recebeu uma foto. Um passaporte novinho em cima de uma mesa de padaria.
B Sérgio, engenheiro calmo, fala pausado|O meu saiu. Falta alguém que saiba pedir informação em Londres.
A Denise, professora de inglês, prática e irônica|Eu sei pedir. Entender a resposta já é outra história.
M Ela vai?
C Foram em outubro. Quartos separados na ida, que ela quis fazer uma coisa na ordem certa. Ele apostou que não durava o primeiro dia.
M Eu aposto que não passou do aeroporto.`],
["O peixe do Toninho", "Pego no flagra", `
C Essa é da Sandra, cinquenta anos, costureira em Osasco. Faz barra, ajusta vestido de festa e escuta a vida do bairro inteiro.
M Costureira sabe mais que delegado.
M Casada há vinte e seis anos com o Toninho, motorista de entrega com um caminhãozinho próprio, cinquenta e três, engraçado, prestativo, querido até pelo cobrador.
C E há um ano e meio o Toninho descobriu uma paixão: pescaria. Todo último fim de semana do mês, num rancho sem sinal.
B Toninho, marido bom de conversa e ruim de memória|Lá no rancho não pega celular, meu bem. É só eu, o Zé Carlos, a vara e Deus.
M Quatro testemunhas, nenhuma que fale.
C Voltava no domingo à noite com uma caixa de isopor e três tilápias limpinhas.
A Sandra, costureira, fala mansa e perigosa|Que peixe educado, Toninho. Já vem sem escama, sem barriga e do mesmo tamanho.
B Toninho, marido bom de conversa e ruim de memória|O rapaz do rancho limpa. Cinco reais por cabeça.
A Sandra, costureira, fala mansa e perigosa|Então tira uma foto do dourado antes dele limpar.
B Toninho, marido bom de conversa e ruim de memória|Peixe grande não posa, meu bem. Se eu solto a vara pra pegar o celular, ele leva tudo.
M E ela ria, porque o homem era engraçado. Dava gosto acreditar nele.
C Ela fritava, ele comia falando da luta que foi puxar o maior. E ela acreditava, porque nunca tinha tido motivo.
M Até quando?
M Até um domingo de novembro, em que ela foi lavar a mochila e achou um cartão no bolso de dentro.
A Sandra, costureira, fala mansa e perigosa|"Meu amor, força nesse primeiro Natal sem ela. Você não está mais sozinho. Com amor, L."
M Sem ela quem?
B Toninho, marido bom de conversa e ruim de memória|Ah, isso? É do Zé Carlos, coitado. A mulher dele faleceu. Caiu na minha mochila.
A Sandra, costureira, fala mansa e perigosa|A Marisa morreu? Eu fiz a barra da calça dela quinta-feira.
B Toninho, marido bom de conversa e ruim de memória|Não... a outra. A primeira. É que ele ainda sente.
M Mentiu, se enrolou e matou a mulher errada.
C Ela disse "coitado" e foi estender roupa. A Sandra é assim: quanto mais calma, pior.
M Na segunda, antes de jogar fora o isopor, ela viu grudada no fundo, meio rasgada, uma etiqueta de supermercado.
A Sandra, costureira, fala mansa e perigosa|Tilápia inteira limpa. Um quilo e oitocentos. Sorocaba.
M O peixe tem nota fiscal!
C O rancho ficava, segundo o marido, pro lado oposto, na beira de um rio em Juquiá.
M E tinha mais coisa que ela só somou agora.
M O Toninho voltava da pescaria sem queimadura de sol. A marca da aliança sumia e reaparecia. E a poupança deles, da reforma do telhado, ele dizia que tinha mudado de banco.
A Sandra, costureira, fala mansa e perigosa|Toninho, quanto que está rendendo aquele dinheiro do telhado?
B Toninho, marido bom de conversa e ruim de memória|Rendendo bem. Rendendo quietinho. Não mexe que é melhor.
P A Sandra tem um cartão e uma etiqueta. O que ela faz?|Põe o peixe na mesa e exige a verdade|Espera o próximo fim de semana e vai atrás
M Vai atrás, claro. Ela tem paciência de fazer bainha em véu de noiva.
C Só que ela não dirige. Quem dirige é a Neusa, vizinha, sessenta anos, um carro vermelho e nenhuma discrição.
B Neusa, vizinha motorista, fala alto|Sorocaba? Eu levo! Eu levo agora! Quer que eu leve um facão?
A Sandra, costureira, fala mansa e perigosa|Quero que leve óculos escuros e fale baixo.
B Neusa, vizinha motorista, fala alto|Os óculos eu tenho.
C O Zé Carlos, apertado pela própria Marisa, entregou o que sabia: nunca tinha ido a rancho nenhum. Só emprestava o nome e a caixa de isopor.
M Zé Carlos fornecedor de álibi.
C E entregou uma pista. O Toninho tinha comentado de uma doceira que fazia o melhor bolo de fubá de Sorocaba.
M A Sandra levou meia hora pra achar: "Doces da Lurdinha". Na foto do perfil, uma mulher bonita de avental. Na última postagem, a mão dela com um anel.
A Sandra, costureira, fala mansa e perigosa|"Domingo tem almoço pra família. Ele pediu e eu disse sim." Domingo, Neusa. É o fim de semana da pescaria.
B Neusa, vizinha motorista, fala alto|Sandra do céu, o homem vai noivar! Casado! Com você!
M Último sábado do mês. O Toninho sai cedo, de colete de pesca e chapéu.
B Toninho, marido bom de conversa e ruim de memória|Trago um dourado pra você, meu amor.
A Sandra, costureira, fala mansa e perigosa|Traz. Se não achar no mercado, pode ser outro.
C Ele riu sem entender e deu um beijo na testa dela.
M Domingo, onze da manhã, as duas na estrada. A Neusa ultrapassando caminhão e perguntando do facão.
C Casinha amarela, portão aberto, cheiro de pernil e uma faixa de papel na varanda.
M A Sandra foi devagar até a janela da cozinha.
M Lá estava o marido, de camisa aberta até o meio, o avental da outra amarrado na cintura, enquanto a família esperava na sala. A Lurdinha passou cobertura no dedo e levou até a boca dele.
C Ele segurou o pulso dela, lambeu o açúcar sem pressa, puxou a mulher contra a pia e falou alguma coisa no pescoço que fez ela fechar os olhos.
M Vinte e seis anos e ele nunca fez isso com cobertura em Osasco.
C A Sandra escreveu que não foi o beijo. Foi ele estar de pé, leve, rindo como não ria em casa fazia anos.
B Neusa, vizinha motorista, fala alto|Vai entrar ou vai ficar aí assistindo novela?
C Ela ajeitou o cabelo, pegou a bolsa e tocou a campainha.
C Quem abriu foi a Lurdinha, ainda corada, com a aliança nova no dedo.
B Lurdinha, doceira doce até descobrir|Pois não? A senhora é da encomenda?
A Sandra, costureira, fala mansa e perigosa|Sou a Sandra. A esposa do Toninho.
C A Lurdinha olhou, olhou de novo, e a cor foi embora do rosto dela. Segurou no batente.
B Lurdinha, doceira doce até descobrir|Mas... a senhora morreu.
M COMO É QUE É?
B Lurdinha, doceira doce até descobrir|Vai fazer um ano em janeiro. Ele me mostrou a sua foto. Ele chorou. Eu escrevi um cartão. A gente rezou um terço pela senhora!
C A Sandra segurou a bolsa com as duas mãos.
M O cartão era pra ela! Era um pêsame pela própria Sandra!
C E a Sandra em pé na varanda, muito viva, lendo mentalmente o próprio cartão de pêsames.
A Sandra, costureira, fala mansa e perigosa|E eu morri de quê? Se não for incômodo.
B Lurdinha, doceira doce até descobrir|Coração. Dormindo. Ele disse que a senhora não sofreu.
A Sandra, costureira, fala mansa e perigosa|Que bom. Pelo menos isso ele me deu.
C Nisso vem o viúvo lá de dentro, secando a mão no avental, perguntando quem era.
B Toninho, marido bom de conversa e ruim de memória|Quem é, minha flor? Se for o bolo da tia...
M Ele viu a falecida.
B Toninho, marido bom de conversa e ruim de memória|Sandra! Meu bem! Eu posso explicar.
C A Sandra não se mexeu um centímetro.
B Lurdinha, doceira doce até descobrir|Explica primeiro pra mim, que eu acendi vela.
A Sandra, costureira, fala mansa e perigosa|Explica sentado, que o almoço é de família e eu sou a sua há vinte e seis anos. Antes e depois de morrer.
C Na mesa estavam a mãe da Lurdinha, dois irmãos, uma cunhada e um pernil. Todo mundo com a taça pronta pro brinde.
M Ele contou o quê?
C Que se apaixonou, que não sabia terminar, que inventou a viuvez numa noite pra não perder a Lurdinha e depois não teve como desmentir.
B Toninho, marido bom de conversa e ruim de memória|Eu amo as duas, cada uma de um jeito.
B Neusa, vizinha motorista, fala alto|De que jeito? Uma viva e outra morta?
C Foi aí que a Lurdinha parou de chorar e fez cara de quem fecha o caixa.
B Lurdinha, doceira doce até descobrir|Toninho, e os dezoito mil que eu te emprestei pra transferir o jazigo dela?
M Jazigo! Ele cobrou o túmulo!
A Sandra, costureira, fala mansa e perigosa|Lurdinha, ele tirou vinte e dois da poupança do nosso telhado. Disse que mudou de banco.
B Lurdinha, doceira doce até descobrir|Pra mim ele disse que aquilo era a economia dele de viúvo. E trocou o caminhão por um mais novo.
C As duas se olharam. Ali, naquela hora, acabou a rivalidade.
P Duas mulheres enganadas na mesma sala. O que elas fazem?|Cada uma resolve o seu e nunca mais se veem|Se juntam e cobram cada centavo
M Sentaram na cozinha com um caderno. A Sandra de um lado, a Lurdinha do outro, e a Neusa servindo o pernil.
C Somaram quarenta mil. Quase certinho a diferença que ele pagou no caminhão novo.
A Sandra, costureira, fala mansa e perigosa|Você tem os comprovantes?
B Lurdinha, doceira doce até descobrir|Tenho. E áudio dele chorando a sua morte, se ajudar.
A Sandra, costureira, fala mansa e perigosa|Ajuda. Mas não me mostra hoje.
C O Toninho ficou na varanda, de avental, sem as chaves do caminhão, que a Neusa guardou dentro da blusa.
B Neusa, vizinha motorista, fala alto|Aqui ninguém pega.
M Processo?
M Acordo, na frente de advogado, antes que virasse processo de estelionato. Ele vendeu o caminhão e pagou as duas. Voltou a ser empregado dos outros.
C A Sandra pediu o divórcio em janeiro. Reformou o telhado em março. Em abril, aprendeu a dirigir.
M E a Lurdinha?
M Fez o bolo de aniversário dela em agosto e veio entregar em Osasco, sem cobrar. Ficaram conversando até de madrugada.
B Lurdinha, doceira doce até descobrir|Sandra, aquelas tilápias era eu que comprava. Ele dizia que era doação pro asilo. Você chegou a comer?
A Sandra, costureira, fala mansa e perigosa|Todo mês. Estavam ótimas. Mercado muito bom o seu.
M Eu levantava da cadeira e batia palma.
M E o cartão de pêsames está num quadrinho no ateliê, em cima da máquina. Cliente pergunta quem morreu.
A Sandra, costureira, fala mansa e perigosa|Uma mulher que fritava peixe sem fazer pergunta.`],
["Guarda compartilhada", "Proibidão", `
C A Fabiana tem quarenta e três anos, é arquiteta em Santos e mandou a história dizendo que já foi muito julgada e quer ser julgada direito.
M Pode deixar. Aqui o serviço é completo.
M Ela foi casada onze anos com o Leandro, corretor de seguros. Bonito, divertido, e incapaz de pagar um boleto no dia.
M Separaram há três anos, sem traição, por cansaço. Ela cansou de ser a mãe dele.
C Ficaram duas coisas sem resolver: a casinha de Peruíbe, que ninguém queria vender, e o Paçoca, um vira-lata caramelo.
B Leandro, o ex, charmoso e enrolado|A casa a gente vê depois. O cachorro fica um domingo com cada um. E o divórcio, deixa que eu resolvo com o advogado.
A Fabiana, arquiteta, decidida e teimosa|Você vai resolver? Você?
B Leandro, o ex, charmoso e enrolado|Vou. Confia em mim uma vez.
M "Confia em mim" é a frase mais cara do Brasil.
C Meses depois ele mandou mensagem: "Saiu, Fabi. Estamos livres." Ela brindou sozinha com vinho de mercado e nunca pediu pra ver o papel.
C Hoje ela é noiva do Otávio, dentista, quarenta e oito anos, um homem que confirma o horário do jantar e guarda a garantia da torradeira.
B Otávio, o noivo dentista, gentil e metódico|Amor, comprei uma coleira com localizador pro Paçoca. Configurei um aviso: se ele sair de Santos, a gente recebe.
M Que fofo. Guarda essa fofura.
C O Leandro também arrumou noiva. Bruna, trinta e três, personal, que já remarcou o casamento três vezes.
B Bruna, a noiva do ex, personal direta|Fabiana, na boa, ele sempre foi assim com cartório? Toda vez aparece um papel que falta.
A Fabiana, arquiteta, decidida e teimosa|Sempre foi assim com tudo. Ele chegou atrasado no nosso.
C Num domingo de agosto, o Leandro vai devolver o cachorro debaixo de um temporal. A rua alaga, o Otávio está num congresso em Curitiba.
B Leandro, o ex, charmoso e enrolado|Não dá pra voltar agora. Tem um café?
C Teve café. Depois teve a garrafa que estava aberta. Depois ele lembrou de uma viagem em que o carro atolou e ela riu até perder o ar.
M Memória boa com vinho é crime organizado.
C A luz piscou. Ela levantou pra pegar uma vela e ele levantou junto. No corredor estreito, ficaram.
M Ele sabia exatamente onde: atrás da orelha, onde ninguém mais tinha achado em três anos.
A Fabiana, arquiteta, decidida e teimosa|Isso é jogo sujo.
C Ela falou isso puxando a camisa dele. A porta do quarto fechou e o Paçoca ficou do lado de fora, ofendido.
M E no dia seguinte, o arrependimento.
C Veio. Durou até quarta-feira.
B Leandro, o ex, charmoso e enrolado|Eu não paro de pensar. Me diz que você também não.
A Fabiana, arquiteta, decidida e teimosa|Não para de pensar e não escreve. Meu noivo lê receita no meu celular.
C Ela se prometeu que era despedida. Se despediram em setembro, se despediram duas vezes em outubro, e em novembro já tinham escova de dente.
M Onde?
C Em Peruíbe. A casinha que ninguém queria vender. Ela ia "medir pra reforma". Ele ia "atender cliente no litoral sul".
B Tereza, sócia da Fabiana, debochada|Fabiana, você mediu essa casa sete vezes. É uma casa de sessenta metros quadrados. O que tanto cresce lá?
A Fabiana, arquiteta, decidida e teimosa|Cuida da sua planta baixa, Tereza.
M A Tereza já sacou.
B Tereza, sócia da Fabiana, debochada|Eu não vou te julgar. Vou só perguntar: você quer casar com o Otávio ou quer querer casar com o Otávio?
C Ela não respondeu. Porque o Otávio era bom. Nunca tinha feito nada pra merecer aquilo, e era isso que acabava com ela.
B Otávio, o noivo dentista, gentil e metódico|Escolhi a música da entrada. Aquela que você cantou no carro. Você lembra?
C Era uma música que ela tinha cantado pensando no outro.
M Aí dói.
P A Fabiana está noiva de um e apaixonada pelo ex. O que ela faz?|Termina o noivado antes de qualquer coisa|Vai a Peruíbe uma última vez pra ter certeza
M A famosa última vez, a sétima da série.
C Um sábado no meio de dezembro. O Otávio de plantão, a Bruna num campeonato em Campinas. O Leandro passa pra pegar o cachorro, que o domingo era dele.
M Só que dessa vez o cachorro vai com os dois.
C Ela entrou no carro dele, o Paçoca no banco de trás, abanando o rabo. De coleira.
M A COLEIRA!
M A família reunida na estrada. Vidro aberto, ele com a mão no joelho dela, o cachorro com a orelha ao vento.
C Em Peruíbe, fizeram peixe, tomaram banho de mar no fim da tarde e voltaram cheios de sal e sem paciência nenhuma pra esperar o chuveiro.
M Enquanto isso, em Santos, um celular apitava dentro do bolso de um jaleco.
B Otávio, o noivo dentista, gentil e metódico|"Paçoca saiu da área segura." Que estranho. Fabiana disse que estava no escritório. Deve ser o Leandro levando ele pra praia.
C Ele liga pro escritório, atende a Tereza.
B Tereza, sócia da Fabiana, debochada|A Fabiana? Está... medindo.
B Otávio, o noivo dentista, gentil e metódico|De novo?
C O Otávio é um homem de contar. Sem querer, começou a somar quantas vezes tinha ouvido a palavra medindo desde outubro. Deu sete.
B Otávio, o noivo dentista, gentil e metódico|Bruna, desculpa te ligar. O Leandro está com você em Campinas?
B Bruna, a noiva do ex, personal direta|Ele disse que ia visitar cliente. Por quê? Me manda esse mapa.
M Milhares de anos de inteligência humana derrotados por um vira-lata.
C Nove da noite. A Fabiana de camisa dele, o Leandro de toalha, abrindo outra garrafa. O Paçoca levanta a cabeça e corre pro portão, feliz.
B Leandro, o ex, charmoso e enrolado|Ué, por que ele está fazendo festa?
A Fabiana, arquiteta, decidida e teimosa|Ele só faz festa assim pra quem ele conhece.
C Farol aceso na cortina. Dois carros. O Otávio num, a Bruna no outro, de agasalho do campeonato.
M Pegos na botija, de toalha.
C Não deu nem pra inventar. A toalha é um documento.
B Leandro, o ex, charmoso e enrolado|Gente, não é o que parece. A gente estava tratando da casa.
B Bruna, a noiva do ex, personal direta|É uma toalha, Leandro.
B Otávio, o noivo dentista, gentil e metódico|Eu dei a coleira pra você não perder o que ama.
C Essa frase ela disse que vai carregar pro resto da vida. Ele não gritou. Só tirou os óculos e ficou limpando a lente, sem parar.
B Bruna, a noiva do ex, personal direta|Três datas, Leandro. Eu remarquei três datas. E você na praia com a sua ex.
B Leandro, o ex, charmoso e enrolado|Bruna, calma, eu sou um homem livre, a gente nem casou ainda...
C A Bruna tirou o agasalho do campeonato, devagar, como quem vai demorar.
B Bruna, a noiva do ex, personal direta|Livre? Você quer contar pra ela ou eu conto?
M Contar o quê?
C E contou de braços cruzados, sem olhar pro noivo.
B Bruna, a noiva do ex, personal direta|O cartório recusou o nosso papel em setembro. Pediram a certidão dele com o divórcio averbado. Ele jurou que era erro deles. Não existe divórcio, Fabiana.
A Fabiana, arquiteta, decidida e teimosa|Como não existe? Ele me mandou mensagem. "Estamos livres."
B Bruna, a noiva do ex, personal direta|Semana passada eu fui no fórum. O advogado deu entrada, ele não pagou as custas e arquivaram.
M MEU DEUS. Eles ainda são casados!
C Silêncio. Só o Paçoca lambendo o pé de um por um.
A Fabiana, arquiteta, decidida e teimosa|Há quanto tempo você sabe?
B Leandro, o ex, charmoso e enrolado|Desde o fim de setembro. Quando eu mandei o saiu, achei que era só esperar. Eu ia resolver sem vocês saberem.
M Ele ia resolver. Ele.
C A Fabiana fez a conta. Desde outubro ele se deitava com ela sabendo que era marido. E não contou.
B Bruna, a noiva do ex, personal direta|Então, tecnicamente, a amante aqui sou eu.
B Otávio, o noivo dentista, gentil e metódico|E eu fiquei noivo de uma mulher casada.
C E a Fabiana, que se achava a vilã, descobriu que estava traindo o noivo com o próprio marido.
B Leandro, o ex, charmoso e enrolado|Fabi, pensa bem. Isso é um sinal. A gente nunca se separou. Vamos ficar.
M Três semanas antes ela teria chorado de alegria. Ali, de camisa dele, olhou e viu o boleto, o atraso, o "deixa que eu resolvo".
A Fabiana, arquiteta, decidida e teimosa|Você não queria ficar casado. Você só esqueceu de se separar.
P Casada com um, noiva de outro. Qual é a saída da Fabiana?|Fica com o marido e assume o que sente|Fica sem nenhum dos dois e arruma a própria vida
M Ela vestiu a própria roupa. Primeiro passo de qualquer mulher séria.
M Na segunda cedo, procurou um advogado, pagou as custas do bolso dela e guardou o comprovante.
B Tereza, sócia da Fabiana, debochada|Você pagou o seu próprio divórcio e ainda tirou xerox?
A Fabiana, arquiteta, decidida e teimosa|Três. E uma eu vou mandar plastificar.
M Pro Otávio, ela contou tudo sem enfeitar. As datas batiam com o mapa, não tinha o que esconder.
A Fabiana, arquiteta, decidida e teimosa|Eu não vou pedir pra você ficar. Só não quero que você ache que foi culpa sua.
B Otávio, o noivo dentista, gentil e metódico|Eu sei que não foi. Eu vou demorar pra saber isso de madrugada.
M Coitado do Otávio. Eu casava com ele.
C Devolveu a coleira pra ela configurar no próprio celular. Disse que não queria mais receber aviso de onde ela estava.
M E a Bruna e o Leandro?
C A Bruna terminou por mensagem de voz de doze segundos. Ele ficou com o apartamento vazio e o domingo do cachorro.
M E entre os dois, acabou?
M O divórcio saiu em abril, de verdade, com averbação. Em maio ele levou o Paçoca e perguntou se tinha café.
A Fabiana, arquiteta, decidida e teimosa|Tem. Na padaria da esquina.
M Ela fechou a porta e encostou nela um tempo, com o coração disparado. Vontade ela ainda tinha. Só que agora quem manda na vontade é ela.`],
["Corrida particular", "Proibidão", `
C Quem conta é o Anderson, trinta e sete anos, motorista de aplicativo em Campinas, café sem açúcar e doze horas de volante.
M Motorista de aplicativo é confessionário com ar-condicionado.
C Morava há três anos com a Kelly, trinta e um, recepcionista numa clínica de pele. Estavam juntando pra dar entrada num apartamento na planta.
B Kelly, namorada, manhosa e apressada|Amor, terça e quinta vou chegar tarde. A clínica pagou um curso de atendimento pra mim.
A Anderson, motorista, observador e boa praça|Curso de quê? Você atende bem, até demais.
B Kelly, namorada, manhosa e apressada|Atendimento premium. E me manda sua agenda, pra eu saber onde você está. Fico preocupada.
M Que namorada cuidadosa.
C Ela também tinha um perfume novo. Disse que era amostra de cliente.
M Numa terça de setembro, chega mensagem no número do anúncio de corrida particular que ele postou no perfil. Mulher de uns quarenta e cinco, óculos de armação fina, na porta de uma ótica no Cambuí.
B Helena, dona de ótica, elegante e direta|Anderson, né? Você faz corrida particular? Terça e quinta, sete da noite. Pago o dobro.
A Anderson, motorista, observador e boa praça|Faço. Mas por que eu? A senhora nem viu como eu dirijo.
B Helena, dona de ótica, elegante e direta|Uma amiga indicou.
A Anderson, motorista, observador e boa praça|Que amiga?
B Helena, dona de ótica, elegante e direta|Uma amiga. Sete horas, então.
M Ela não falou o nome. Anota.
C Chamava-se Helena, dona de duas óticas, casada com um dermatologista de outdoor. E o destino era sempre o mesmo: o estacionamento na frente de um flat.
M Ela descia?
M Não descia. Pedia pra ele apagar o farol e ficava olhando a entrada por uma hora, sem fazer nada.
A Anderson, motorista, observador e boa praça|Dona Helena, a gente está esperando alguém ou desistindo de alguém?
B Helena, dona de ótica, elegante e direta|As duas coisas. E pode parar com o dona.
C Na segunda semana ela trouxe dois cafés. O dele sem açúcar.
A Anderson, motorista, observador e boa praça|Como a senhora sabe que é sem açúcar?
B Helena, dona de ótica, elegante e direta|Você tem cara.
M Cara de sem açúcar? Essa mulher está lendo ficha.
B Helena, dona de ótica, elegante e direta|E se alguém pedir a sua agenda, essas noites você está em Barão Geraldo. Não quero ninguém sabendo onde eu ando.
A Anderson, motorista, observador e boa praça|Barão Geraldo. Anotado.
C Ele achou charme. Homem acha muita coisa charme quando a mulher cheira bem.
M Conversavam de tudo. Ela contou que abriu a primeira ótica sozinha e que o marido dizia pros amigos que era o passatempo dela.
B Helena, dona de ótica, elegante e direta|Faz seis anos que ele não olha no meu olho. Logo no olho, que é o meu ganha-pão.
A Anderson, motorista, observador e boa praça|Eu olho. É o retrovisor, mas eu olho.
M Anderson, comporte-se.
C Ela demorou a desviar. Naquela noite pediu pra voltar pelo caminho mais longo e passou pro banco da frente.
B Kelly, namorada, manhosa e apressada|Amor, e Barão Geraldo hoje? Muita corrida?
A Anderson, motorista, observador e boa praça|Esperando passageiro, Kelly. Curso acabou cedo?
B Kelly, namorada, manhosa e apressada|Não, estou no intervalo. Curiosidade.
C Ela estava curiosa toda terça e toda quinta. Ele achou que era saudade.
P O Anderson está se envolvendo com a passageira. O que ele faz?|Cancela a corrida particular e fica na dele|Continua, porque o dinheiro e a companhia são bons
M Continuou. Pelo apartamento na planta, claro. Grande sacrifício.
C Em outubro choveu granizo. Pararam num posto fechado, o teto fazendo um barulho de pipoca, o vidro todo embaçado.
B Helena, dona de ótica, elegante e direta|Há quanto tempo ninguém te pergunta se você está cansado?
C Ele não soube responder. Ela tirou os óculos, dobrou devagar, pôs no painel e esperou.
M Mulher de ótica tirando os óculos é a coisa mais indecente que existe.
C Ele podia ter ligado o carro. Puxou o freio de mão que já estava puxado.
M O beijo começou tímido e acabou com o banco deitado, a blusa dela fora do lugar e a boca no pescoço, o granizo abafando tudo.
C Foi ele quem parou, segurando o pulso dela.
A Anderson, motorista, observador e boa praça|Eu tenho uma pessoa em casa.
B Helena, dona de ótica, elegante e direta|Eu sei.
C Ela disse isso baixo, sem surpresa nenhuma. E se virou pra janela.
M Ela sabe. Como assim ela sabe?
C Ele nunca tinha falado da Kelly. Só foi lembrar disso dois dias depois, e achou que alguma coisa devia ter escapado.
C Contou tudo pro Dirceu, taxista do ponto perto da rodoviária, sessenta e tantos, que já tinha visto de tudo pelo retrovisor.
B Dirceu, taxista veterano, desconfiado|Passageira que paga o dobro e não vai a lugar nenhum está comprando outra coisa. O que ela está comprando, menino?
A Anderson, motorista, observador e boa praça|Companhia.
B Dirceu, taxista veterano, desconfiado|Companhia não escolhe motorista pelo nome.
M Escuta o Dirceu.
C Ele não escutou. Chegou dezembro, a entrada do apartamento quase completa e ele dormindo mal, com dois segredos no banco do carro.
B Kelly, namorada, manhosa e apressada|Amor, você anda estranho. Sexta é a confraternização da clínica, vou dormir na casa da Bia.
A Anderson, motorista, observador e boa praça|Dorme. Manda um beijo pra Bia.
M E a Helena?
C Na sexta, a Helena liga fora do dia de costume.
B Helena, dona de ótica, elegante e direta|Preciso de um favor. Meu marido vai beber. Pega o carro dele comigo, busca às onze e leva. Ele acha que é motorista contratado.
A Anderson, motorista, observador e boa praça|O seu marido, Helena? Eu? Depois do posto?
B Helena, dona de ótica, elegante e direta|Por favor. É a última coisa que eu te peço.
P Ela quer que ele leve o marido dela. O Anderson aceita?|Aceita, por curiosidade de ver o tal marido|Recusa, isso está esquisito demais
M Aceitou. O homem tem curiosidade e prestação.
C Onze e dez, frente do restaurante. Ele no sedã preto do doutor, de boné enfiado na testa e o coração na goela.
C O doutor entra atrás, rindo, afrouxando a gravata. E não entra sozinho.
B Sandro, dermatologista, vaidoso e folgado|Pode tocar pro flat, chefe. E liga um som, que a gente quer privacidade.
B Kelly, namorada, manhosa e apressada|Aumenta o ar também, que a minha perna está grudando.
M É A KELLY!
C O perfume chegou antes do cinto. Ela nem olhou pra frente. Quem olha pra motorista?
C No retrovisor, a mão do doutor subindo pelo joelho dela, ela rindo no ouvido dele, do jeito manhoso que o Anderson achava que era só de casa.
B Sandro, dermatologista, vaidoso e folgado|E o seu namorado, o motorista?
B Kelly, namorada, manhosa e apressada|Relaxa. Eu vejo a agenda dele. Hoje está lá no outro lado da cidade.
M No outro lado do banco, minha filha!
C Ele dirigiu dois quilômetros sem respirar. Parou num semáforo vermelho e tirou o boné.
A Anderson, motorista, observador e boa praça|Kelly, atendimento premium é esse aqui?
C Ela gritou. O doutor bateu a cabeça no teto.
B Kelly, namorada, manhosa e apressada|Amor! Não é o que você está vendo!
A Anderson, motorista, observador e boa praça|Estou vendo pelo espelho, Kelly. E está mais perto do que parece.
B Sandro, dermatologista, vaidoso e folgado|Companheiro, vamos ser adultos. Eu pago a corrida e uma gorjeta generosa.
M O Anderson disse que a palavra gorjeta quase custou um dente ao doutor. Mas ele era réu primário e queria continuar sendo.
A Anderson, motorista, observador e boa praça|O carro é seu, doutor. Quem desce sou eu.
C Encostou, largou a chave no painel e ligou pro Dirceu ir buscar ele.
M E só então caiu a ficha de quem mandou ele até aquela porta.
M Quinze minutos depois ele estava na frente da casa da Helena, batendo no portão.
A Anderson, motorista, observador e boa praça|Você sabia. Você sabia quem ia entrar no meu carro.
M Ela abriu o celular sem dizer nada e mostrou uma foto: a Kelly na praia, abraçada nele, no perfil dela. Data de agosto.
B Helena, dona de ótica, elegante e direta|Eu achei a foto dela no celular do meu marido. Fui no perfil dela e achei você, marcado. E no seu, o anúncio de motorista particular.
M Não teve amiga nenhuma. Ela caçou o homem.
C O café sem açúcar estava numa legenda antiga da Kelly. A clínica de pele era do doutor. E o flat era dos dois, terça e quinta, no lugar do curso. Entravam de carro pela garagem, e da calçada não dava pra provar nada.
B Helena, dona de ótica, elegante e direta|Eu ouvi o meu marido rindo no telefone que ela conferia a sua agenda. Por isso o Barão Geraldo. Pra ela se sentir segura.
C Ele tinha achado que era discrição de mulher casada.
A Anderson, motorista, observador e boa praça|Então eu fui o quê? Isca? Testemunha?
B Helena, dona de ótica, elegante e direta|No começo, testemunha. Meu advogado disse pra contratar um detetive. Eu achei que o outro traído tinha direito de ver.
A Anderson, motorista, observador e boa praça|E o posto? O granizo? Estava no plano?
C Ela ficou muito tempo sem falar. Pela primeira vez desde setembro, sem resposta pronta.
B Helena, dona de ótica, elegante e direta|Não estava. Foi a única coisa que não estava. E é a única que você não vai acreditar.
M Eu acredito. Não sei se perdoo, mas acredito.
C Ele não acreditou. Mandou ela apagar o número dele e foi dormir no carro.
C A Kelly pediu pra voltar duas vezes. Ele devolveu a metade dela da entrada, centavo por centavo, e ficou sem apartamento.
M E o doutor?
M A clínica, que era metade da Helena, fechou na partilha. O outdoor agora anuncia outra coisa.
C Em março, sete da noite de uma terça, toca uma corrida comum no aplicativo. Passageira: Helena. Saindo da ótica no Cambuí.
M Aceita ou não aceita?
C Ele olhou a tela até quase expirar. E aceitou.
B Helena, dona de ótica, elegante e direta|Desta vez não pedi você. Faz duas semanas que eu peço corrida nesta hora. Vieram dez motoristas.
A Anderson, motorista, observador e boa praça|E se nunca fosse eu?
B Helena, dona de ótica, elegante e direta|Aí era pra não vir.
M Ele perguntou pra onde ela ia. Ela olhou o destino que tinha digitado, riu e disse que não lembrava.
A Anderson, motorista, observador e boa praça|Então põe o cinto, que eu vou pelo caminho longo. E desta vez é preço normal, sem pagar o dobro.`],
];
