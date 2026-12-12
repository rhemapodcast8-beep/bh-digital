export interface LicaoAdultos2027 {
  numero: number; slug: string; titulo: string; texto: string; aureoRef: string; aureo: string;
  verdade: string; introducao: string; contexto: string; objetivos: string[];
  topicos: { titulo: string; referencia: string; pontos: { titulo: string; comentario: string }[] }[];
  lingua?: { idioma: string; forma: string; transliteracao: string; lexical: string; contexto: string; interpretacao: string; aplicacao: string; fonte: string }[];
  teologia: string; aplicacao: string; conclusao: string; perguntas: string[];
}

const li: LicaoAdultos2027[] = [
  {
    "numero": 1,
    "slug": "01-o-chamado-ao-arrependimento-e-a-esperanca",
    "titulo": "O Chamado ao Arrependimento e à Esperança",
    "texto": "Zacarias 1:1–6",
    "aureoRef": "Atos 3:19",
    "aureo": "Arrependei-vos, pois, e convertei-vos, para que sejam apagados os vossos pecados, e venham, assim, os tempos do refrigério pela presença do Senhor.",
    "verdade": "Deus chama o seu povo ao arrependimento e apresenta-lhe uma esperança gloriosa.",
    "introducao": "Zacarias começa sua mensagem voltando o olhar dos repatriados para a história recente. O retorno da Babilônia não apagava automaticamente as consequências da infidelidade; a reconstrução do templo tampouco substituía a renovação da aliança. A primeira palavra do profeta une advertência e promessa: voltar para Deus é possível porque o próprio Senhor promete voltar-se para o povo.",
    "contexto": "Zacarias profetizou no segundo ano de Dario I, por volta de 520 a.C., no período persa. Parte dos exilados havia regressado sob autorização imperial, mas a comunidade era pequena, economicamente frágil e desanimada. O templo permanecia inacabado. Ageu e Zacarias encorajaram a reconstrução, enquanto Zacarias também confrontou a memória espiritual que levara ao exílio. Seu livro combina chamados diretos, visões noturnas e oráculos de esperança messiânica.",
    "objetivos": [
      "Situar o ministério de Zacarias no período pós-exílico.",
      "Explicar o chamado ao retorno a Deus em 1:1–6.",
      "Relacionar arrependimento, perdão e esperança cristã sem confundi-los com mera emoção."
    ],
    "topicos": [
      {
        "titulo": "I — Contexto Histórico",
        "referencia": "Zacarias 1:1",
        "pontos": [
          {
            "titulo": "Contexto histórico (v.1)",
            "comentario": "A data situa a profecia no reinado de Dario. O retorno autorizado por Ciro havia iniciado uma nova etapa, mas a comunidade enfrentava oposição, escassez e perda de referências. A palavra profética não oferece nostalgia: interpreta o presente à luz da aliança e convoca o povo a reconstruir sua vida diante de Deus."
          },
          {
            "titulo": "O profeta (v.1b)",
            "comentario": "O nome Zacarias significa “YHWH se lembrou”. Ele é identificado como filho de Berequias e neto de Ido; a tradição sacerdotal associada à família ajuda a compreender sua atenção ao templo, ao sacerdócio e à santidade. A identidade do mensageiro serve à mensagem, mas a autoridade final é atribuída à palavra do Senhor."
          },
          {
            "titulo": "O ministério",
            "comentario": "Zacarias ministra junto de Ageu, em meio à retomada da obra do templo. Sua mensagem não separa reconstrução material de renovação espiritual: a casa de Deus deveria expressar uma comunidade novamente comprometida com a aliança."
          }
        ]
      },
      {
        "titulo": "II — Sobre o Livro",
        "referencia": "Zacarias 1–14",
        "pontos": [
          {
            "titulo": "A natureza da atividade profética",
            "comentario": "O profeta interpreta a história, denuncia o pecado e anuncia a ação futura de Deus. Zacarias alterna discurso direto, imagens simbólicas e promessas. Símbolos exigem leitura contextual: o próprio anjo intérprete explica algumas visões, e os ecos bíblicos ajudam a evitar especulações arbitrárias."
          },
          {
            "titulo": "Estrutura e assunto",
            "comentario": "Os capítulos 1–8 concentram chamados e visões ligados à restauração da comunidade e do templo; 9–14 ampliam a perspectiva para o rei messiânico, a purificação e o dia do Senhor. O livro mantém juntos o horizonte histórico do retorno e a esperança escatológica."
          },
          {
            "titulo": "No Novo Testamento",
            "comentario": "Os evangelhos e outros escritos cristãos retomam imagens de Zacarias, especialmente o rei humilde (9:9), o pastor ferido (13:7) e aquele que é traspassado (12:10). Essas releituras identificam correspondências cristológicas sem apagar o contexto original do profeta."
          }
        ]
      },
      {
        "titulo": "III — Repreensão e Esperança",
        "referencia": "Zacarias 1:2–6",
        "pontos": [
          {
            "titulo": "A indignação de Javé (v.2)",
            "comentario": "O versículo 2 atribui a ira divina às práticas persistentes dos antepassados. Não se trata de capricho: a linguagem pactual descreve a oposição santa de Deus à injustiça e à idolatria que destroem a comunhão. O passado é lembrado para interromper sua repetição."
          },
          {
            "titulo": "Um apelo ao arrependimento (v.3)",
            "comentario": "“Tornai para mim” apresenta retorno relacional e concreto: abandonar caminhos contrários à aliança e voltar-se ao Senhor. A resposta “eu tornarei para vós” anuncia favor restaurador; não compra o amor divino, mas descreve a comunhão renovada que a graça oferece."
          },
          {
            "titulo": "“E não sejais como vossos pais” (v.4)",
            "comentario": "A geração anterior ouviu os profetas, mas não lhes deu atenção. A advertência distingue ouvir sons de acolher a palavra com obediência. A comunidade pós-exílica precisa aprender da história para não repetir a resistência que culminou no exílio."
          },
          {
            "titulo": "Uma pergunta retórica (vv.5,6)",
            "comentario": "A pergunta dos versículos 5–6 lembra que os antepassados morreram e que as palavras proféticas os alcançaram. A história confirma tanto a seriedade do juízo quanto a fidelidade de Deus à sua palavra. O arrependimento é urgente precisamente porque a palavra divina não é vazia."
          }
        ]
      }
    ],
    "lingua": [
      {
        "idioma": "Hebraico",
        "forma": "שׁוּב",
        "transliteracao": "šûḇ (shuv)",
        "lexical": "voltar, retornar; em usos causativos, fazer voltar.",
        "contexto": "O verbo está por trás do apelo “tornai para mim” em Zacarias 1:3; o mesmo campo verbal estrutura a resposta “eu tornarei para vós”.",
        "interpretacao": "O sentido lexical é retorno. No contexto da aliança, o paralelismo descreve restauração da relação e da lealdade, não uma fórmula automática para obter prosperidade.",
        "aplicacao": "Arrependimento bíblico envolve reorientar caminho e confiança para Deus, com frutos observáveis na vida.",
        "fonte": "BDB, entrada שׁוּב; https://biblehub.com/bdb/7725.htm"
      },
      {
        "idioma": "Grego",
        "forma": "μετανοήσατε / ἐπιστρέψατε",
        "transliteracao": "metanoēsate / epistrepsate",
        "lexical": "mudar de disposição; voltar-se, retornar.",
        "contexto": "Atos 3:19 usa os dois imperativos ao chamar os ouvintes à resposta diante de Jesus.",
        "interpretacao": "Lucas une mudança e retorno. O vocabulário grego não substitui o contexto hebraico de Zacarias, mas mostra como a igreja apostólica formulou o chamado ao arrependimento.",
        "aplicacao": "A resposta cristã inclui reconhecer o pecado, voltar-se a Deus e viver a renovação que ele concede.",
        "fonte": "Léxico de Atos 3:19: https://biblehub.com/lexicon/acts/3-19.htm"
      }
    ],
    "teologia": "A passagem preserva a responsabilidade humana e a iniciativa graciosa de Deus. O povo é chamado a voltar, mas a promessa de que o Senhor se volta para ele funda a esperança. O livro ensinará que restauração não é simples retorno geográfico: envolve presença, purificação, justiça e expectativa do Rei prometido.",
    "aplicacao": "Para professores e igrejas, a memória do fracasso deve produzir humildade e aprendizado, não fatalismo nem superioridade. O ensino do arrependimento precisa apontar para a misericórdia de Deus e para mudanças concretas de conduta, evitando reduzi-lo a culpa sem esperança.",
    "conclusao": "Zacarias inicia a restauração com uma convocação que atravessa gerações: escutar a palavra, abandonar caminhos antigos e voltar ao Senhor. A promessa de sua presença transforma a advertência em esperança e oferece o eixo para as visões que seguem.",
    "perguntas": [
      "Que práticas precisam ser abandonadas para que o retorno a Deus seja concreto?",
      "Como lembrar os erros do passado sem reproduzi-los nem viver preso à culpa?",
      "De que modo a promessa divina sustenta o chamado ao arrependimento?"
    ]
  },
  {
    "numero": 2,
    "slug": "02-deus-esta-presente-entre-o-seu-povo",
    "titulo": "Deus Está Presente entre o seu Povo",
    "texto": "Zacarias 1:7–17",
    "aureoRef": "Jeremias 29:10",
    "aureo": "Assim diz o Senhor: Certamente que, passados setenta anos em Babilônia, vos visitarei e cumprirei sobre vós a minha boa palavra.",
    "verdade": "O infinito amor de Deus está claramente revelado nas Escrituras Sagradas.",
    "introducao": "A primeira visão noturna responde à ansiedade de uma comunidade que vê ruínas e pergunta se Deus ainda se importa. Um cavaleiro entre murtas recebe o relatório de patrulheiros: as nações estão tranquilas, mas Jerusalém continua abatida. O silêncio aparente não significa abandono; o Senhor declara seu zelo e promete consolo e reconstrução.",
    "contexto": "A visão é datada do vigésimo quarto dia do décimo primeiro mês do segundo ano de Dario, cerca de três meses depois do chamado inicial. As murtas situam a cena num vale; o cenário modesto contrasta com os impérios que parecem seguros. A referência aos setenta anos retoma o tempo do exílio anunciado por Jeremias, agora visto como período que chegou ao limite da promessa.",
    "objetivos": [
      "Interpretar os elementos centrais da primeira visão.",
      "Compreender a tensão entre a paz das nações e a aflição de Jerusalém.",
      "Explicar como zelo, compaixão e promessa sustentam a esperança."
    ],
    "topicos": [
      {
        "titulo": "I — A visão do homem entre as murtas",
        "referencia": "Zacarias 1:7–9",
        "pontos": [
          {
            "titulo": "O homem do cavalo vermelho (v.8)",
            "comentario": "A figura aparece como mensageiro associado ao Senhor e ocupa posição central na visão. O texto não autoriza identificar automaticamente cada detalhe com uma pessoa divina; permite afirmar que o mensageiro representa a presença e a autoridade do Senhor no cenário."
          },
          {
            "titulo": "As murtas (v.8b)",
            "comentario": "As murtas são arbustos de vale, imagem de um lugar discreto e rebaixado. O povo restaurado não está no centro dos impérios, mas a visão situa o enviado divino no meio desse cenário humilde. A esperança bíblica não depende de prestígio político."
          },
          {
            "titulo": "Os cavalos e os cavaleiros (vv.8c,9)",
            "comentario": "Os cavalos indicam mensageiros em movimento e vigilância. A visão fornece uma cena de reconhecimento do mundo, não um código completo para cronologias modernas. A pergunta do profeta abre caminho para a interpretação dada pelo anjo."
          }
        ]
      },
      {
        "titulo": "II — Deus zela por Jerusalém e pelo seu povo",
        "referencia": "Zacarias 1:10–13",
        "pontos": [
          {
            "titulo": "Resposta dos patrulheiros angelicais (vv.10,11)",
            "comentario": "Os enviados percorrem a terra e informam que ela está em repouso. A tranquilidade imperial é ambígua: não significa justiça nem restauração de Jerusalém. O contraste revela a ferida de uma comunidade que continua esperando a intervenção prometida."
          },
          {
            "titulo": "Os setenta anos do cativeiro (v.12)",
            "comentario": "O período recorda a palavra de Jeremias sobre o exílio. A expressão não deve ser transformada em aritmética rígida desligada de seu uso profético; aqui afirma que o tempo de disciplina não anulou a aliança e que Deus não esqueceu sua promessa."
          },
          {
            "titulo": "O pedido do anjo do SENHOR (v.13)",
            "comentario": "O anjo pergunta até quando faltará compaixão a Jerusalém. A intercessão dá voz à angústia do povo e mostra que a oração bíblica pode levar a Deus perguntas honestas sobre justiça e demora."
          }
        ]
      },
      {
        "titulo": "III — O consolo e a esperança da presença divina",
        "referencia": "Zacarias 1:13–17",
        "pontos": [
          {
            "titulo": "O zelo de Deus por Jerusalém (vv.13,14)",
            "comentario": "Zelo comunica compromisso intenso com a aliança. Deus não observa a devastação com indiferença; sua compaixão orienta a restauração e reafirma que Jerusalém continua objeto de sua atenção."
          },
          {
            "titulo": "A ira de Deus “contra as nações em descanso” (v.15)",
            "comentario": "As potências excederam sua função ao tratar o povo com crueldade. A serenidade dos impérios não é absolvição: o juízo divino confronta arrogância e violência, sem transformar Israel em agente de vingança privada."
          },
          {
            "titulo": "Promessa de restauração (vv.16,17)",
            "comentario": "O Senhor promete voltar-se para Jerusalém, ter a casa reconstruída e estender sobre a cidade o cordel de medir. A restauração tem dimensão concreta — cidade, templo e vida coletiva — e abre a série de visões."
          }
        ]
      }
    ],
    "lingua": [
      {
        "idioma": "Hebraico",
        "forma": "קָנָא",
        "transliteracao": "qannāʾ",
        "lexical": "ser zeloso, ardoroso; demonstrar zelo.",
        "contexto": "A linguagem de zelo aparece no oráculo que interpreta a visão, em Zacarias 1:14–15.",
        "interpretacao": "O termo expressa compromisso intenso, que pode incluir ira contra a infidelidade ou defesa apaixonada da aliança. Aqui fundamenta a ação restauradora de Deus.",
        "aplicacao": "A esperança não repousa em força política, mas no compromisso fiel do Senhor com seu povo.",
        "fonte": "BDB, entrada קנא: https://biblehub.com/bdb/7065.htm"
      }
    ],
    "teologia": "A visão coloca a presença de Deus no meio de uma realidade ainda incompleta. A restauração anunciada não apaga o sofrimento passado, mas afirma que o juízo não foi a última palavra. A justiça do Senhor se dirige contra a opressão e seu zelo sustenta a reconstrução.",
    "aplicacao": "Comunidades em reconstrução podem confundir demora com abandono e prosperidade alheia com aprovação divina. O texto convida a orar, perseverar e trabalhar por restauração sem medir a fidelidade de Deus pelo conforto imediato.",
    "conclusao": "O homem entre as murtas anuncia que Deus está atento ao que os impérios ignoram. Seu zelo responde à aflição de Jerusalém com consolo, juízo contra a arrogância e promessa de presença.",
    "perguntas": [
      "Que aspectos da visão ajudam a comunidade a nomear a sensação de abandono?",
      "Como distinguir paz aparente de justiça verdadeira?",
      "Que formas concretas de reconstrução comunitária expressam esperança?"
    ]
  },
  {
    "numero": 3,
    "slug": "03-o-poder-de-deus-contra-os-inimigos",
    "titulo": "O Poder de Deus contra os Inimigos",
    "texto": "Zacarias 1:18–21",
    "aureoRef": "1 Crônicas 29:11",
    "aureo": "Tua é, Senhor, a magnificência, e o poder, e a honra, e a vitória, e a majestade; porque teu é tudo quanto há nos céus e na terra; teu é, Senhor, o reino, e tu te exaltaste sobre todos como chefe.",
    "verdade": "Deus permanece soberano sobre a história e derrota todos os poderes que se levantam contra o seu povo.",
    "introducao": "A segunda visão responde ao trauma das forças que dispersaram Judá. Quatro chifres representam poderes que espalharam o povo e feriram Jerusalém; quatro artesãos surgem para abatê-los. A mensagem não convida a calcular inimigos contemporâneos por meio de um mapa simbólico: proclama que nenhuma potência recebe domínio absoluto sobre a história.",
    "contexto": "Judá experimentara conquista, deportação e destruição por impérios. No período persa, o retorno não significava soberania nacional plena. A visão usa imagens familiares do Antigo Testamento, em que chifres simbolizam força e domínio. Os artesãos são agentes aptos a derrubar aquilo que parecia invencível.",
    "objetivos": [
      "Explicar o simbolismo dos chifres e dos artesãos no contexto da visão.",
      "Relacionar a imagem à história de dispersão e restauração de Judá.",
      "Aplicar a soberania divina sem legitimar vingança ou triunfalismo."
    ],
    "topicos": [
      {
        "titulo": "I — Sobre os quatro chifres",
        "referencia": "Zacarias 1:18–19",
        "pontos": [
          {
            "titulo": "“E levantei os meus olhos, e olhei” (v.18)",
            "comentario": "A fórmula narrativa marca uma nova cena e convida o leitor a observar. O número quatro pode representar abrangência em relação aos quatro pontos cardeais; o texto, porém, não nomeia quatro impérios específicos. A imagem deve ser interpretada pelo próprio diálogo da visão."
          },
          {
            "titulo": "Usos do chifre nas Escrituras",
            "comentario": "Chifres de animais eram sinais visíveis de força e defesa. Em poesia e profecia, a imagem passa a representar poder régio, militar ou político. O leitor reconhece o símbolo porque ele se apoia numa experiência cultural concreta."
          },
          {
            "titulo": "O sentido figurado do chifre",
            "comentario": "A interpretação explica que os chifres espalharam Judá, Israel e Jerusalém. A visão dá nome ao efeito do poder imperial: dispersão e terror. O sofrimento é reconhecido sem que o profeta apague a responsabilidade histórica de quem o produziu."
          }
        ]
      },
      {
        "titulo": "II — Os quatro ferreiros",
        "referencia": "Zacarias 1:20",
        "pontos": [
          {
            "titulo": "Um ofício em Israel (v.20)",
            "comentario": "A palavra descreve trabalhadores habilidosos, frequentemente associados a madeira, pedra ou metal. Em vez de guerreiros equipados com armas, a visão mostra especialistas capazes de trabalhar sobre o que está danificado."
          },
          {
            "titulo": "A diversidade dos ofícios",
            "comentario": "A imagem sugere que Deus dispõe de instrumentos variados para cumprir seus propósitos. O texto não detalha ferramentas nem identidades; essa reserva impede que uma leitura posterior confunda a figura com uma lista de nações."
          },
          {
            "titulo": "Uma figura apropriada",
            "comentario": "A cada chifre corresponde um agente que o faz tremer e o derruba. A simetria comunica suficiência: a opressão não permanece sem contestação. A ação salvadora é atribuída a Deus, ainda que agentes históricos participem dela."
          },
          {
            "titulo": "Os quatro ferreiros e o contexto histórico (v.20)",
            "comentario": "A comunidade conhecia obras de reconstrução e trabalho manual. Os artesãos que levantam o que foi destruído formam um contraponto poético aos poderes que destruíram. A visão encoraja o povo a construir com perseverança."
          }
        ]
      },
      {
        "titulo": "III — A vitória de Deus sobre os inimigos espirituais",
        "referencia": "Zacarias 1:19–21",
        "pontos": [
          {
            "titulo": "Qual a identidade dos quatro chifres? (v.19)",
            "comentario": "O texto define os chifres pelo que fizeram: dispersaram o povo e levantaram a cabeça contra Judá. A ênfase está no poder opressor, não numa chave secreta para nomear cada unidade política."
          },
          {
            "titulo": "Qual a identidade dos quatro ferreiros? (v.21)",
            "comentario": "Os artesãos são os agentes que Deus suscita para aterrorizar e derrubar o poder que se exaltou. A visão afirma a ação de Deus sem transformar seus instrumentos em salvadores autônomos."
          },
          {
            "titulo": "O quarto ferreiro",
            "comentario": "A libertação não autoriza orgulho nem revanche. O povo que antes foi vítima recebe esperança para reconstruir e obedecer. Na leitura cristã, a confiança última está na justiça de Deus, não na violência sacralizada."
          }
        ]
      }
    ],
    "lingua": [
      {
        "idioma": "Hebraico",
        "forma": "קֶרֶן",
        "transliteracao": "qeren",
        "lexical": "chifre; por extensão figurada, força ou poder.",
        "contexto": "Zacarias 1:18–21 usa “chifres” para as forças que dispersaram Judá.",
        "interpretacao": "A metáfora parte do animal e descreve domínio agressivo; a própria explicação do texto determina seu referente coletivo.",
        "aplicacao": "A igreja pode denunciar estruturas opressoras e confiar na justiça divina, sem converter a imagem em autorização para hostilidade contra pessoas.",
        "fonte": "BDB, entrada קֶרֶן: https://biblehub.com/strongs/hebrew/7162.htm"
      }
    ],
    "teologia": "O texto confessa que os impérios são reais, mas não absolutos. A providência de Deus limita o poder que se torna destrutivo e abre possibilidades de restauração. O foco recai no caráter do Senhor como governante, não em qualquer poder humano que reivindique falar em seu nome.",
    "aplicacao": "Ensinar esta passagem requer consolar quem sofre injustiça e, ao mesmo tempo, evitar interpretações conspiratórias. O chamado é à fidelidade, à ação responsável e à esperança de que a violência não terá a palavra final.",
    "conclusao": "Os chifres mostram o alcance da opressão; os artesãos mostram que ela não está fora do governo de Deus. A visão fortalece a comunidade para reconstruir sem ceder ao medo ou à vingança.",
    "perguntas": [
      "Que abusos de poder a visão nos ensina a nomear?",
      "Como a esperança da justiça divina pode sustentar respostas não vingativas?",
      "Por que o texto evita identificar nominalmente cada chifre?"
    ]
  },
  {
    "numero": 4,
    "slug": "04-jerusalem-e-o-homem-com-o-cordel-de-medir",
    "titulo": "Jerusalém e o Homem com o Cordel de Medir",
    "texto": "Zacarias 2:1–13",
    "aureoRef": "Zacarias 8:22",
    "aureo": "Assim, virão muitos povos e poderosas nações buscar, em Jerusalém, o Senhor dos Exércitos e suplicar a bênção do Senhor.",
    "verdade": "A mensagem profética apresenta o estado de Jerusalém ontem, hoje e o seu futuro glorioso.",
    "introducao": "A terceira visão apresenta um homem que mede Jerusalém. A medição convencional delimitava a cidade, mas o anúncio que segue rompe a expectativa: a população crescerá para além dos muros, e o próprio Senhor será muro de fogo ao redor e glória no meio. A cidade restaurada é segura pela presença divina e aberta às nações.",
    "contexto": "No período pós-exílico, Jerusalém era pequena e vulnerável. Muros protegiam a população e marcavam limites urbanos. A promessa de uma cidade sem muros não romantiza a insegurança: desloca a fonte da segurança para Deus e prevê crescimento. A ordem para sair da Babilônia mantém uma dimensão histórica ligada aos que ainda permaneciam na diáspora.",
    "objetivos": [
      "Interpretar a medição e a promessa de Jerusalém sem muros.",
      "Explicar a presença divina como proteção e glória.",
      "Relacionar Sião, retorno do exílio e acolhimento das nações."
    ],
    "topicos": [
      {
        "titulo": "I — O homem com o cordel de medir",
        "referencia": "Zacarias 2:1–2",
        "pontos": [
          {
            "titulo": "A identidade do agrimensor (vv.1,2)",
            "comentario": "O profeta vê um homem com instrumento de medição e pergunta seu destino. A medição sinaliza atenção e planejamento; no diálogo, não serve para fixar fronteiras definitivas, mas introduz a promessa de uma Jerusalém que excede seu contorno presente."
          },
          {
            "titulo": "O cordel (v.1b)",
            "comentario": "Cordéis eram usados para estabelecer limites e orientar construções. O símbolo remete a uma cidade real, cuja vida precisa ser reorganizada, mas a revelação corrige qualquer expectativa de que a restauração se esgote num perímetro arquitetônico."
          },
          {
            "titulo": "A medição de Jerusalém (v.2)",
            "comentario": "A cidade medida é a comunidade que regressa e aguarda crescimento. O profeta não confunde esperança com dados demográficos imediatos; apresenta a palavra divina que abre um horizonte maior do que a fragilidade presente."
          }
        ]
      },
      {
        "titulo": "II — Jerusalém sem muros e o muro de fogo divino",
        "referencia": "Zacarias 2:3–8",
        "pontos": [
          {
            "titulo": "A perspectiva humana é substituída pela perspectiva de Deus (vv.3,4)",
            "comentario": "O jovem medidor é interrompido porque Jerusalém transbordará. A visão opõe a escala humana, que calcula a segurança por defesas, à promessa do Senhor, que assume proteção e presença. Isso não desvaloriza prudência urbana; reordena a confiança."
          },
          {
            "titulo": "A ordem para fugir de Babilônia (vv.6,7)",
            "comentario": "A convocação dirige-se aos que ainda vivem na terra do norte e relembra a dispersão. É um apelo histórico ao retorno, não uma licença para mapear toda comunidade contemporânea como Babilônia. A libertação exige deixar a acomodação ao exílio."
          },
          {
            "titulo": "Os judeus no mundo hoje",
            "comentario": "A diáspora torna visível que a história de Israel não se reduz a quem vive em Jerusalém. A promessa reúne os dispersos e reafirma a continuidade do povo mesmo através de fronteiras e mudanças políticas."
          },
          {
            "titulo": "Qual o significado de “depois da glória” (v.8)",
            "comentario": "A expressão anuncia que o Senhor agirá contra as nações que tocaram em seu povo. Sua proteção é descrita com a imagem sensível da menina dos olhos. A linguagem de aliança transmite cuidado profundo, não fragilidade divina."
          }
        ]
      },
      {
        "titulo": "III — A presença de Deus no meio do seu povo",
        "referencia": "Zacarias 2:8–13",
        "pontos": [
          {
            "titulo": "A metáfora da “menina do olho” (v.8b)",
            "comentario": "A metáfora comunica vulnerabilidade e cuidado: ferir o povo atingido pelo Senhor equivale a tocar aquilo que se protege com maior zelo. O texto condena a violência imperial e fundamenta a defesa divina."
          },
          {
            "titulo": "O levantar a mão e o reverso (v.9)",
            "comentario": "A expressão “levantarei a minha mão sobre eles” refere-se às nações que despojaram Israel. No uso bíblico, erguer a mão pode representar ação poderosa e juízo; aqui, a própria imagem anuncia a reversão: os que serviram como opressores se tornam presa, e Israel deixa de ser despojado. A promessa pertence à justiça de Deus e não autoriza vingança privada."
          },
          {
            "titulo": "O alcance da bênção de Israel (vv.10,11)",
            "comentario": "A promessa amplia o horizonte para povos que se associam ao Senhor e passam a integrar seu povo. A restauração de Sião não termina em exclusividade étnica fechada; torna-se testemunho da presença de Deus entre as nações.\n\nO silêncio diante do Senhor convocado de sua santa morada antecipa sua ação. A promessa de habitar no meio do povo transforma Jerusalém em sinal de presença, juízo e acolhimento."
          },
          {
            "titulo": "Revitalização da promessa de Deus (vv.12,13)",
            "comentario": "A herança de Judá e a eleição de Jerusalém são reafirmadas. O profeta apresenta uma comunidade reunida e consagrada, cuja esperança repousa na escolha graciosa de Deus."
          }
        ]
      }
    ],
    "lingua": [
      {
        "idioma": "Hebraico",
        "forma": "קָו",
        "transliteracao": "qāw",
        "lexical": "linha, cordel ou instrumento de medição.",
        "contexto": "O vocábulo aparece na imagem do cordel em Zacarias 1:16; Zacarias 2:1 emprega outra forma para o instrumento do homem que mede.",
        "interpretacao": "O campo lexical ajuda a compreender a imagem de delimitação, mas a forma específica de Zacarias 2:1 não deve ser substituída por qāw.",
        "aplicacao": "Observar a forma realmente usada evita que uma explicação lexical correta seja aplicada ao versículo errado.",
        "fonte": "BDB, entrada קָו: https://biblehub.com/strongs/hebrew/6957.htm"
      }
    ],
    "teologia": "A imagem da cidade sem muros combina universalidade e particularidade: Deus continua comprometido com Sião, mas muitos povos buscarão sua presença. A segurança é teológica, não uma rejeição ingênua de medidas concretas de proteção. O centro é o próprio Senhor habitando no meio.",
    "aplicacao": "A igreja pode aprender a receber pessoas de muitas origens e a não confundir proteção com fechamento. Sua vida comunitária deve tornar perceptível a presença de Deus por meio de justiça, hospitalidade e fidelidade.",
    "conclusao": "O cordel começa medindo uma cidade e termina revelando um futuro que excede seus muros. Jerusalém é restaurada porque Deus a protege e habita nela; as nações são convidadas a participar dessa esperança.",
    "perguntas": [
      "O que muda quando a segurança da comunidade é relacionada à presença de Deus?",
      "Como a promessa de povos unidos ao Senhor desafia exclusivismos?",
      "Que responsabilidades práticas acompanham a esperança de acolhimento?"
    ]
  },
  {
    "numero": 5,
    "slug": "05-o-simbolismo-da-purificacao-do-sumo-sacerdote-josue",
    "titulo": "O Simbolismo da Purificação do Sumo Sacerdote Josué",
    "texto": "Zacarias 3:1–10",
    "aureoRef": "Zacarias 3:8",
    "aureo": "Ouve, pois, Josué, sumo sacerdote, tu e os teus companheiros que se assentam diante de ti, porque são homens portentosos; eis que eu farei vir o meu servo, o Renovo.",
    "verdade": "Em Cristo, Deus perdoa, purifica e restaura todos os que se aproximam dele.",
    "introducao": "A quarta visão coloca Josué, o sumo sacerdote, diante do anjo do Senhor enquanto o acusador se opõe a ele. As vestes sujas são removidas e substituídas. O gesto não encobre a culpa: Deus a trata, restaura o sacerdote e o comissiona. A purificação de um representante torna-se sinal para a comunidade e aponta para a promessa do Renovo.",
    "contexto": "Josué, chamado Jesua em Esdras e Neemias, liderava o sacerdócio na comunidade que reconstruía o templo. A restauração institucional não podia ignorar o pecado que contaminara o povo. No imaginário jurídico e cultual, vestes limpas indicavam condição apropriada para o serviço; a cena mostra que a renovação sacerdotal depende da iniciativa divina.",
    "objetivos": [
      "Descrever a acusação contra Josué e a resposta divina.",
      "Interpretar as vestes limpas e a restauração do sacerdócio.",
      "Explicar a relação entre Renovo, pedra e esperança messiânica."
    ],
    "topicos": [
      {
        "titulo": "I — Josué diante do acusador",
        "referencia": "Zacarias 3:1–2",
        "pontos": [
          {
            "titulo": "Quem mostrou a visão ao profeta? (v.1)",
            "comentario": "Josué está diante do anjo do Senhor e Satanás à sua direita para acusá-lo. O cenário é judicial; o texto não banaliza a acusação nem descreve uma disputa equilibrada entre forças iguais. O Senhor repreende o acusador e escolhe Jerusalém."
          },
          {
            "titulo": "O sumo sacerdote Josué (v.1)",
            "comentario": "Josué é indivíduo histórico e representante do sacerdócio restaurado. Sua condição afeta a possibilidade de culto público. A visão mostra que a renovação nacional inclui a purificação de quem ministra."
          },
          {
            "titulo": "Satanás, o opositor (vv.1b,2)",
            "comentario": "A resposta divina fundamenta-se na eleição misericordiosa de Jerusalém, comparada a um tição tirado do fogo. A comunidade sobreviveu ao exílio como objeto de graça, não por inocência própria."
          }
        ]
      },
      {
        "titulo": "II — O perdão e a troca das vestes",
        "referencia": "Zacarias 3:3–5",
        "pontos": [
          {
            "titulo": "O sacerdócio",
            "comentario": "A sujeira torna visível a inadequação cultual e moral. O texto não informa um ritual específico de remoção; sua força está no contraste entre a condição de Josué e a ordem de Deus para retirar a culpa."
          },
          {
            "titulo": "As vestes",
            "comentario": "O anjo ordena que a roupa suja seja tirada e declara que a iniquidade foi removida. Perdão aqui não é maquiagem: o impedimento é tratado por iniciativa divina para que o sacerdote possa voltar ao serviço."
          },
          {
            "titulo": "O ritual da mudança de vestes (vv.4,5)",
            "comentario": "A substituição assinala dignidade e reintegração sacerdotal. Josué permanece responsável por andar nos caminhos do Senhor e guardar o encargo; a graça restaura para uma vocação obediente, não para autonomia."
          }
        ]
      },
      {
        "titulo": "III — O Renovo e a promessa da salvação",
        "referencia": "Zacarias 3:8–10",
        "pontos": [
          {
            "titulo": "Os “homens portentosos” (v.8)",
            "comentario": "Josué e seus companheiros são chamados homens de presságio: a situação presente aponta para uma obra maior que Deus ainda fará. O sacerdócio restaurado é sinal, não cumprimento exaustivo da esperança."
          },
          {
            "titulo": "“O meu servo, o Renovo” (v.8b)",
            "comentario": "Renovo é imagem vegetal de vida que brota após corte. A promessa se conecta a outros textos proféticos que anunciam um descendente davídico justo, e aqui aparece dentro de uma cena sacerdotal de restauração."
          },
          {
            "titulo": "A figura do Messias (vv.9,10)",
            "comentario": "A pedra com sete olhos e a inscrição que Deus grava concentram atenção em sua obra completa e vigilante. O sentido exato dos olhos não é detalhado, mas a promessa afirma que a iniquidade será removida num só dia. A conclusão vislumbra paz comunitária."
          }
        ]
      }
    ],
    "lingua": [
      {
        "idioma": "Hebraico",
        "forma": "צֶמַח",
        "transliteracao": "ṣemaḥ",
        "lexical": "broto, rebento, crescimento vegetal.",
        "contexto": "Zacarias 3:8 chama o servo prometido “Renovo”; o termo reaparece em 6:12.",
        "interpretacao": "Lexicalmente é uma imagem de brotação. Sua leitura como título messiânico decorre do contexto profético e de suas conexões, não de o substantivo sozinho significar “Messias”.",
        "aplicacao": "A imagem consola comunidades que parecem cortadas: Deus pode fazer surgir futuro onde a força humana vê apenas ruína.",
        "fonte": "Léxico hebraico: https://biblehub.com/hebrew/6780.htm"
      }
    ],
    "teologia": "A visão reúne eleição, perdão, purificação e serviço. A acusação é respondida por Deus, que remove a iniquidade e reconstitui o sacerdote para uma vida responsável. Na leitura cristã, o Renovo encontra cumprimento em Jesus, sem apagar a referência imediata a Josué e à restauração do sacerdócio.",
    "aplicacao": "A igreja deve reconhecer o pecado com seriedade e anunciar perdão com esperança. Pessoas restauradas são chamadas ao serviço, enquanto a graça impede que o ministério se torne fonte de autossuficiência ou condenação permanente.",
    "conclusao": "Josué é limpo, vestido e novamente comissionado. A visão ensina que a restauração do povo começa com a iniciativa misericordiosa de Deus e aponta para uma remoção mais ampla do pecado.",
    "perguntas": [
      "Como a cena distingue acusação, culpa e perdão?",
      "De que modo a graça restaura para o serviço?",
      "Que vínculos a imagem do Renovo estabelece com outras promessas bíblicas?"
    ]
  },
  {
    "numero": 6,
    "slug": "06-o-simbolismo-do-castical-de-ouro-e-das-duas-oliveiras",
    "titulo": "O Simbolismo do Castiçal de Ouro e das Duas Oliveiras",
    "texto": "Zacarias 4:1–14",
    "aureoRef": "Apocalipse 1:12",
    "aureo": "E virei-me para ver quem falava comigo. E, virando-me, vi sete castiçais de ouro.",
    "verdade": "A obra de Deus é realizada pelo poder do Espírito Santo, e não somente pelos recursos humanos.",
    "introducao": "A quinta visão retoma o projeto do templo. Um candelabro abastecido por azeite e flanqueado por duas oliveiras suscita perguntas ao profeta. A palavra central encoraja Zorobabel: a tarefa não será concluída por força militar ou capacidade humana isolada, mas pelo Espírito do Senhor. A visão une sustento, liderança e perseverança.",
    "contexto": "Zorobabel era governador de Judá e responsável político pela reconstrução, enquanto Josué liderava o sacerdócio. A comunidade tinha poucos recursos em comparação aos grandes projetos do passado. A imagem do candelabro remete ao mobiliário do santuário; a visão reafirma a continuidade do culto sem reduzir o símbolo a um esquema detalhado de instituições modernas.",
    "objetivos": [
      "Identificar o castiçal e as oliveiras como sinais de provisão contínua.",
      "Explicar a palavra dirigida a Zorobabel.",
      "Ler as duas testemunhas no horizonte de Zacarias e suas releituras posteriores com cautela."
    ],
    "topicos": [
      {
        "titulo": "I — O castiçal de ouro e as duas oliveiras",
        "referencia": "Zacarias 4:1–3",
        "pontos": [
          {
            "titulo": "O despertar do profeta (v.1)",
            "comentario": "O anjo desperta Zacarias como alguém que retorna do sono. A fórmula sublinha que a visão depende de revelação recebida; o profeta não controla o que vê nem decifra tudo de imediato."
          },
          {
            "titulo": "O castiçal (vv.2,3)",
            "comentario": "O utensílio de ouro, com lâmpadas e reservatório, evoca luz sustentada para o espaço sagrado. A configuração da visão difere do candelabro descrito em outros textos, por isso a comparação deve observar continuidades sem presumir identidade completa."
          },
          {
            "titulo": "As duas oliveiras (v.3b)",
            "comentario": "Duas oliveiras aparecem junto do recipiente e fornecem óleo. A imagem sugere provisão abundante e contínua. O sentido das figuras é esclarecido progressivamente por perguntas, pelo oráculo a Zorobabel e pela identificação final."
          }
        ]
      },
      {
        "titulo": "II — “Não por força nem por poder, mas pelo meu Espírito”",
        "referencia": "Zacarias 4:4–9",
        "pontos": [
          {
            "titulo": "Diálogo entre Zacarias e o anjo intérprete (vv.4,5)",
            "comentario": "Zacarias pergunta o significado e recebe outra pergunta: “Não sabes?”. A repetição de sua incompreensão modela a postura do leitor. A interpretação bíblica pede atenção e humildade diante do símbolo."
          },
          {
            "titulo": "A construção do Templo, uma obra do Espírito Santo (v.6)",
            "comentario": "A palavra a Zorobabel não nega planejamento, trabalho ou recursos; nega que estes sejam a causa decisiva da obra de Deus. A montanha de obstáculos se torna planície diante da missão que o Senhor sustenta."
          },
          {
            "titulo": "O construtor do Templo (vv.7,9)",
            "comentario": "As mãos que lançaram os fundamentos concluirão a casa. O prumo celebra o dia de pequenos começos e corrige o desprezo por resultados modestos. A conclusão da obra será ocasião de gratidão, não de culto ao líder."
          }
        ]
      },
      {
        "titulo": "III — O significado das duas oliveiras",
        "referencia": "Zacarias 4:10–14",
        "pontos": [
          {
            "titulo": "As coisas pequenas, o prumo e os sete olhos de Javé (v.10)",
            "comentario": "Zacarias pergunta duas vezes sobre as oliveiras e os ramos que despejam óleo. A repetição revela a importância do sinal e mostra que o leitor deve deixar a própria visão ser corrigida pela explicação recebida.\n\nO prumo na mão de Zorobabel confirma que a reconstrução avançará até sua conclusão. Os “sete olhos” do Senhor percorrem toda a terra: a imagem sublinha conhecimento e cuidado divinos, não vigilância limitada. O desprezo pelo dia das coisas pequenas cede lugar à alegria diante da fidelidade que sustenta uma obra ainda modesta.\n\nA visão não separa liderança, adoração e ação do Espírito. Sua releitura em Apocalipse 11 retoma o par de testemunhas em outro cenário apocalíptico; a alusão não torna todos os pormenores idênticos nem oferece cronograma universal."
          },
          {
            "titulo": "Quem são as duas oliveiras? (vv.11–14)",
            "comentario": "O anjo identifica as figuras como dois filhos do óleo que assistem ao Senhor de toda a terra. No horizonte imediato, a leitura costuma relacioná-los a Zorobabel e Josué, liderança civil e sacerdotal; a formulação enfatiza serviço diante de Deus.\n\nA unidade da obra decorre da provisão do Espírito: liderança civil e sacerdotal servem juntas ao propósito de Deus. Esse tema ajuda a explicar a imagem, mas não constitui um subtópico separado no sumário."
          }
        ]
      }
    ],
    "lingua": [
      {
        "idioma": "Hebraico",
        "forma": "מְנוֹרָה",
        "transliteracao": "mənôrāh",
        "lexical": "candelabro, suporte para lâmpadas.",
        "contexto": "Zacarias 4:2 descreve o utensílio de ouro da visão.",
        "interpretacao": "A palavra nomeia o objeto cultual. O simbolismo da luz e da provisão vem da cena e de seu contexto, não de uma definição lexical isolada.",
        "aplicacao": "A comunidade é chamada a testemunhar como luz sustentada por Deus, sem atribuir a si mesma a fonte da missão.",
        "fonte": "Léxico hebraico: https://biblehub.com/hebrew/4501.htm"
      },
      {
        "idioma": "Hebraico",
        "forma": "רוּחַ",
        "transliteracao": "rûaḥ",
        "lexical": "vento, sopro ou espírito, conforme o contexto.",
        "contexto": "Zacarias 4:6 contrasta recursos humanos com o Espírito do Senhor.",
        "interpretacao": "O substantivo tem amplitude semântica; aqui a expressão “meu Espírito” aponta para a ação divina que capacita a conclusão da obra.",
        "aplicacao": "Dependência do Espírito combina oração, trabalho e perseverança, em vez de passividade.",
        "fonte": "Léxico hebraico: https://biblehub.com/hebrew/7307.htm"
      }
    ],
    "teologia": "A visão combate dois extremos: confiar apenas em capacidade humana e chamar de espiritualidade o abandono de meios responsáveis. O Senhor é a fonte da obra, e Zorobabel trabalha dentro dessa dependência. A luz contínua indica provisão para uma vocação comunitária duradoura.",
    "aplicacao": "Lideranças podem reconhecer limites, valorizar pequenos começos e prestar contas à comunidade. O êxito ministerial não deve ser medido apenas por grandeza visível, mas por fidelidade, justiça e dependência de Deus.",
    "conclusao": "O candelabro brilha porque recebe provisão. A palavra a Zorobabel assegura que o Espírito sustenta o trabalho até sua conclusão e que nenhum começo fiel deve ser desprezado.",
    "perguntas": [
      "Quais são os “pequenos começos” que a comunidade precisa honrar?",
      "Como distinguir dependência espiritual de passividade?",
      "Que responsabilidades as figuras de liderança assumem nesta visão?"
    ]
  },
  {
    "numero": 7,
    "slug": "07-o-juizo-de-deus-e-o-pecado-no-meio-do-povo",
    "titulo": "O Juízo de Deus e o Pecado no Meio do Povo",
    "texto": "Zacarias 5:1–11",
    "aureoRef": "Atos 17:31",
    "aureo": "Porquanto tem determinado um dia em que com justiça há de julgar o mundo, por meio do varão que destinou; e disso deu certeza a todos, ressuscitando-o dos mortos.",
    "verdade": "A sexta e a sétima visões tratam do juízo de Deus contra o pecado e revelam que Deus julgará o mundo inteiro, começando pelo povo de Israel.",
    "introducao": "Depois das visões de encorajamento, Zacarias vê um rolo voando e uma mulher dentro de um efa. As imagens confrontam o pecado que persiste e precisa ser removido da comunidade. A restauração do templo não convive com impunidade: a aliança requer verdade nas casas e relações sociais justas.",
    "contexto": "O rolo era uma forma de documento escrito; suas dimensões extraordinárias sublinham alcance público. O efa era uma medida de capacidade usada no comércio. A visão relaciona juramento falso, roubo e perversidade à economia cotidiana, ao mesmo tempo que projeta o mal para Sinar, nome associado à Babilônia na memória bíblica.",
    "objetivos": [
      "Interpretar o rolo voante como anúncio de sanção pactual.",
      "Explicar o efa e a figura feminina sem tratar a imagem como literal.",
      "Relacionar purificação da comunidade e juízo universal."
    ],
    "topicos": [
      {
        "titulo": "I — O rolo que voava: o juízo de Deus sobre o pecado",
        "referencia": "Zacarias 5:1–4",
        "pontos": [
          {
            "titulo": "O “rolo voante” (v.1)",
            "comentario": "O profeta vê o documento atravessando a terra. Seu tamanho lembra o espaço público em que os mandamentos e julgamentos eram conhecidos. A imagem comunica alcance e inevitabilidade, não uma descrição física a ser reconstruída."
          },
          {
            "titulo": "A pergunta do anjo e a resposta do profeta (v.2)",
            "comentario": "O rolo é a maldição que sai sobre a face de toda a terra. A visão não restringe a responsabilidade a sacerdotes ou governantes: a comunidade inteira está sob a palavra que denuncia o mal."
          },
          {
            "titulo": "O conteúdo do rolo voante (vv.3,4)",
            "comentario": "Os exemplos cobrem violação do próximo e uso desonesto do nome divino. A lei é transgredida tanto na esfera econômica quanto na religiosa. O juízo entra na casa e a consome, expressão de remoção completa do que contradiz a aliança."
          }
        ]
      },
      {
        "titulo": "II — A mulher no meio do efa: a iniquidade removida",
        "referencia": "Zacarias 5:5–9",
        "pontos": [
          {
            "titulo": "A visão do efa (vv.5,6)",
            "comentario": "O efa pertence ao cotidiano do mercado, mas na visão se torna recipiente de iniquidade. O anjo fecha a tampa de chumbo, mostrando contenção do mal. A cena dramatiza uma realidade moral, não recomenda desprezo por mulheres."
          },
          {
            "titulo": "A mulher agachada no meio do efa (vv.7,8)",
            "comentario": "A mulher personifica o mal e é colocada de volta no recipiente. É importante não converter essa imagem literária em afirmação de que mulheres são fonte do pecado. A representação serve à visão e deve ser lida à luz do conjunto bíblico.\n\nA tampa pesada impede que a perversidade escape. O gesto indica que a remoção do mal não é fruto de negação ou de fachada religiosa; requer a intervenção de Deus que o contém e afasta."
          },
          {
            "titulo": "As duas mulheres aladas (v.9)",
            "comentario": "Duas figuras aladas levam o recipiente pelo ar. A visão não fornece zoologia nem nomes; sua função narrativa é transportar o mal para fora da terra onde contaminava a comunidade."
          }
        ]
      },
      {
        "titulo": "III — O destino do efa e o seu significado",
        "referencia": "Zacarias 5:10,11",
        "pontos": [
          {
            "titulo": "A terra de Sinar (vv.10,11)",
            "comentario": "Sinar evoca a região da Babilônia e a memória de Babel. Levar o efa para lá pode significar devolver a perversidade a um lugar simbólico de oposição à ordem de Deus. A identificação geográfica e seu uso teológico precisam permanecer distintos."
          },
          {
            "titulo": "Qual o significado da “casa na terra de Sinar”?",
            "comentario": "O objeto recebe base e casa próprias em Sinar. A cena sugere instalação permanente do mal fora da comunidade restaurada. O destino não é um detalhe para especulação, mas uma promessa de que a impureza não terá morada no povo de Deus."
          }
        ]
      }
    ],
    "lingua": [
      {
        "idioma": "Hebraico",
        "forma": "אֵיפָה",
        "transliteracao": "ʾêfāh",
        "lexical": "efa, medida de capacidade para produtos secos.",
        "contexto": "Zacarias 5:6–10 usa o utensílio de mercado como recipiente visionário.",
        "interpretacao": "O substantivo designa uma medida; o simbolismo da iniquidade surge da interpretação dada na visão.",
        "aplicacao": "A imagem aproxima fidelidade espiritual e honestidade nas práticas econômicas cotidianas.",
        "fonte": "BDB, entrada אֵיפָה: https://biblehub.com/hebrew/374.htm"
      }
    ],
    "teologia": "O conjunto mostra que a restauração exige discernimento moral. O povo não pode celebrar templo reconstruído enquanto tolera fraude, juramento falso e perversidade. Deus julga o que contamina sua comunidade e remove o mal; a igreja lê essa esperança em continuidade com o juízo justo anunciado no Novo Testamento.",
    "aplicacao": "A aula deve trazer a ética econômica para o centro da espiritualidade. Examinar contratos, trabalho, fala e uso do nome de Deus é parte da fidelidade; a linguagem simbólica não pode ser usada para culpabilizar grupos marginalizados.",
    "conclusao": "O rolo torna pública a sentença; o efa mostra o mal contido e levado para longe. A visão chama a comunidade restaurada a uma santidade que alcance culto, palavra e relações econômicas.",
    "perguntas": [
      "Como o texto liga práticas econômicas ao compromisso com Deus?",
      "Que cuidados impedem uma leitura misógina da mulher personificada?",
      "Que formas de impunidade a igreja precisa confrontar em si?"
    ]
  },
  {
    "numero": 8,
    "slug": "08-o-juizo-de-deus-sobre-as-nacoes-inimigas-de-israel",
    "titulo": "O Juízo de Deus sobre as Nações Inimigas de Israel",
    "texto": "Zacarias 6:1–8",
    "aureoRef": "Salmos 68:17",
    "aureo": "Os carros de Deus são vinte milhares, milhares de milhares. O Senhor está entre eles, como em Sinai, no lugar santo.",
    "verdade": "As oito visões revelam que Deus governa a história, consola o seu povo e anuncia o juízo sobre as nações inimigas.",
    "introducao": "A oitava visão encerra o ciclo noturno com quatro carros que saem de entre montes de bronze. Eles são identificados como ventos ou espíritos do céu que partem da presença do Senhor da terra. A imagem conclui que a autoridade divina alcança todos os territórios e conduz a história a uma ordem justa.",
    "contexto": "Carros eram instrumentos de guerra e poder estatal no antigo Oriente Próximo. Cavalos de cores diferentes ajudam a distinguir grupos em movimento, mas a explicação concentra-se no destino e na missão. Os montes de bronze evocam solidez e cenário de saída; o profeta não decodifica cada cor como nação específica.",
    "objetivos": [
      "Ler os carros como mensageiros do governo divino.",
      "Comparar a primeira e a oitava visões sem apagar suas diferenças.",
      "Entender o repouso do Espírito no norte como sinal de juízo concluído."
    ],
    "topicos": [
      {
        "titulo": "I — Os quatro carros e os quatro cavalos",
        "referencia": "Zacarias 6:1",
        "pontos": [
          {
            "titulo": "Pontos de interseção (v.1)",
            "comentario": "O profeta observa uma cena coordenada, semelhante à primeira visão, mas agora o foco está na missão global. A repetição de cavalos mostra vigilância contínua; a mudança para carros acentua ação e execução."
          },
          {
            "titulo": "Os carros e cavalos (v.1b)",
            "comentario": "Os carros sugerem autoridade e mobilidade. As cores — vermelhos, pretos, brancos e baios — diferenciam os grupos, porém o significado depende da explicação posterior, não de um dicionário fixo de cores."
          },
          {
            "titulo": "Os montes de bronze (v.1b)",
            "comentario": "A visão abre com carros entre dois montes. O bronze comunica robustez e talvez recorde imagens de limiar sagrado. O texto não identifica os montes com um mapa moderno; sua função é emoldurar a saída dos mensageiros."
          }
        ]
      },
      {
        "titulo": "II — A origem dos carros e o significado das cores dos cavalos",
        "referencia": "Zacarias 6:2–5",
        "pontos": [
          {
            "titulo": "Comparação entre a primeira e a oitava visões",
            "comentario": "Na primeira visão, patrulheiros relatam que a terra está em repouso. Na última, os carros partem para cumprir uma missão. A sequência progride do diagnóstico à resposta divina."
          },
          {
            "titulo": "Comparação entre as visões de Zacarias e do apóstolo João (vv.2,3)",
            "comentario": "A visão usa linguagem simbólica que será retomada de outras maneiras em textos apocalípticos. Apocalipse 6 também descreve cavalos, mas sem tornar idênticas as cenas. Ecos literários pedem comparação cuidadosa, não fusão."
          },
          {
            "titulo": "Os quatro ventos (vv.4,5)",
            "comentario": "O anjo identifica os carros como quatro ventos ou espíritos do céu que saem depois de se apresentarem ao Senhor de toda a terra. O governo divino é universal; os mensageiros atuam sob sua autoridade."
          }
        ]
      },
      {
        "titulo": "III — Destinatários do juízo divino",
        "referencia": "Zacarias 6:6–8",
        "pontos": [
          {
            "titulo": "Os cavalos pretos, brancos e grisalhos (vv.6,7)",
            "comentario": "Os carros avançam para direções indicadas. O preto segue para o norte, região de onde historicamente vieram invasores que ameaçaram Judá. A visão fala do juízo que alcança potências responsáveis por opressão."
          },
          {
            "titulo": "A ausência dos cavalos vermelhos (v.6)",
            "comentario": "A atribuição dos cavalos varia entre manuscritos e traduções em alguns detalhes, e o texto não oferece chave nacional para cada cor. Não se deve inventar uma lista de reinos a partir de cores isoladas."
          },
          {
            "titulo": "Missão cumprida (v.8)",
            "comentario": "Os mensageiros percorrem a terra e o Espírito do Senhor repousa na região do norte. O repouso assinala que a ação ordenada foi realizada. O consolo vem da justiça de Deus, não da exaltação da guerra."
          }
        ]
      }
    ],
    "lingua": [
      {
        "idioma": "Hebraico",
        "forma": "רוּחוֹת הַשָּׁמַיִם",
        "transliteracao": "rûḥôt haššāmayim",
        "lexical": "ventos/espíritos dos céus.",
        "contexto": "A expressão explica os carros em Zacarias 6:5.",
        "interpretacao": "Ruach pode significar vento ou espírito; a imagem dos carros em movimento favorece “ventos”, enquanto sua origem diante do Senhor comunica agência celestial. A ambiguidade pode ser deliberada.",
        "aplicacao": "A providência divina não é limitada por fronteiras políticas; a igreja espera justiça sem reivindicar controle sobre os instrumentos de Deus.",
        "fonte": "Léxico hebraico רוּחַ: https://biblehub.com/hebrew/7307.htm"
      }
    ],
    "teologia": "O Senhor é chamado de Senhor de toda a terra, título que impede reduzir sua autoridade a uma divindade local. O juízo alcança as nações opressoras, mas a passagem não descreve a comunidade executando vingança. O ciclo visionário termina com soberania divina e movimento em direção à justiça.",
    "aplicacao": "Diante de crises internacionais, a igreja pode interceder por vítimas, denunciar violência e evitar transformar símbolos proféticos em previsões sensacionalistas. A confiança no governo de Deus deve alimentar compaixão ativa.",
    "conclusao": "Os carros saem da presença do Senhor e percorrem a terra. A última visão fecha o ciclo afirmando que Deus vê a opressão, age em escala universal e conduz a história ao repouso de sua justiça.",
    "perguntas": [
      "O que muda na leitura quando o texto chama Deus de Senhor de toda a terra?",
      "Como falar do juízo sem glorificar a guerra?",
      "Que paralelos com Apocalipse são legítimos e quais excedem o texto?"
    ]
  },
  {
    "numero": 9,
    "slug": "09-o-rei-sacerdote-e-a-era-messianica",
    "titulo": "O Rei-Sacerdote e a Era Messiânica",
    "texto": "Zacarias 6:9–15",
    "aureoRef": "Hebreus 6:20",
    "aureo": "Onde Jesus, nosso precursor, entrou por nós, feito eternamente sumo sacerdote, segundo a ordem de Melquisedeque.",
    "verdade": "A coroação simbólica de Josué aponta profeticamente para Cristo, o Rei-Sacerdote, e para o futuro glorioso da Igreja e de Israel.",
    "introducao": "Depois das visões, Zacarias recebe prata e ouro dos repatriados e faz uma coroa para Josué, o sumo sacerdote. O gesto desconcerta porque combina coroa e sacerdócio. Em seguida, a promessa do Renovo fala daquele que edificará o templo, governará no trono e compartilhará o conselho de paz. O sinal aponta para uma liderança futura em que realeza e sacerdócio convergem.",
    "contexto": "Josué é o sacerdote contemporâneo de Zorobabel, descendente davídico. A ação simbólica tem lugar no período persa, quando Judá não possui rei próprio. O texto preserva a tensão entre liderança sacerdotal presente e expectativa de um governante davídico vindouro; os detalhes da coroa e do destinatário exigem leitura atenta das variantes e do fluxo da passagem.",
    "objetivos": [
      "Explicar a coroação de Josué como sinal profético.",
      "Analisar a figura do Renovo e a combinação de trono e sacerdócio.",
      "Relacionar a esperança de Zacarias ao sacerdócio de Cristo em Hebreus."
    ],
    "topicos": [
      {
        "titulo": "I — Um fato histórico com implicações teológicas",
        "referencia": "Zacarias 6:9–10",
        "pontos": [
          {
            "titulo": "Transição na forma de comunicação da revelação",
            "comentario": "As oito visões noturnas chegam ao desfecho, e a fórmula “veio a palavra do SENHOR” introduz uma ordem concreta dirigida a Zacarias (vv.9,10). A sequência mostra que a revelação se comunica tanto por visões quanto por acontecimentos históricos interpretados pela palavra profética."
          },
          {
            "titulo": "A comitiva vinda da Babilônia (vv.10,11)",
            "comentario": "Homens chegados da Babilônia entregam prata e ouro. A cena liga a diáspora ao sustento da reconstrução e introduz os materiais com que o sinal será feito."
          },
          {
            "titulo": "Sobre os membros da comitiva (vv.10,14)",
            "comentario": "A promessa inclui os que estão distantes e condiciona seu cumprimento à obediência diligente. A esperança messiânica expande a reunião do povo para além de Judá.\n\nOs nomes identificam pessoas da comunidade dispersa que participaram da oferta. O texto menciona Heldai, Tobias e Jedaias e também associa outros nomes ao memorial; a informação disponível deve ser apresentada sem preencher lacunas biográficas por conjectura."
          }
        ]
      },
      {
        "titulo": "II — A coroação de Josué e o simbolismo messiânico",
        "referencia": "Zacarias 6:11–14",
        "pontos": [
          {
            "titulo": "As coroas na cabeça do sumo sacerdote (v.11b)",
            "comentario": "Zacarias coloca a coroa na cabeça de Josué. O gesto simbólico não prova que o sumo sacerdote tenha assumido a monarquia; a fala subsequente desloca o olhar para o Renovo que virá."
          },
          {
            "titulo": "Há muitas discussões sobre as duas coroas (vv.11,14b)",
            "comentario": "A tradição textual e as traduções divergem entre uma coroa composta e coroas. A imagem pode representar dignidade régia; o ponto seguro é a tensão intencional entre realeza e sacerdócio que prepara o oráculo."
          },
          {
            "titulo": "“Um memorial no templo do Senhor” (v.14b)",
            "comentario": "A coroa fica como memorial. Os nomes dos doadores vinculam a esperança à participação de pessoas reais na reconstrução e preservam a dimensão comunitária do sinal."
          }
        ]
      },
      {
        "titulo": "III — Cristo: o Rei-Sacerdote que edifica o Templo espiritual",
        "referencia": "Zacarias 6:12–15",
        "pontos": [
          {
            "titulo": "Evidência significativa do simbolismo da coroação (v.12)",
            "comentario": "O personagem é apresentado como aquele que brotará e edificará o templo do Senhor. A construção verbal aponta para iniciativa futura de Deus; não deve ser reduzida ao projeto arquitetônico de Zorobabel, embora dialogue com ele.\n\nHebreus apresenta Jesus como sumo sacerdote segundo a ordem de Melquisedeque. A leitura cristã relaciona essa obra à convergência de autoridade régia e mediação sacerdotal, sem afirmar que Zacarias 6 use a expressão “ordem de Melquisedeque”."
          },
          {
            "titulo": "A glória do Rei-Sacerdote (vv.12,13)",
            "comentario": "O Renovo levará glória, sentar-se-á no trono e governará. A linguagem realeza está explícita, mas o título sacerdotal também aparece: a promessa reúne dimensões que a história pós-exílica ainda não concretizava plenamente.\n\nA paz é fruto de uma ordem de governo em que sacerdócio e realeza cooperam. O texto anuncia reconciliação institucional sob o propósito do Senhor, não simplesmente ausência temporária de guerra."
          },
          {
            "titulo": "O contexto escatológico (v.15)",
            "comentario": "A promessa inclui os que estão distantes e condiciona seu cumprimento à obediência diligente. A esperança messiânica expande a reunião do povo para além de Judá.\n\nA coroa memorial e a oferta da diáspora apontam para uma esperança futura, mas o versículo condiciona o cumprimento à obediência: “isso sucederá, se diligentemente ouvirdes a voz do SENHOR”. A expectativa messiânica não elimina a responsabilidade presente."
          }
        ]
      }
    ],
    "lingua": [
      {
        "idioma": "Hebraico",
        "forma": "צֶמַח",
        "transliteracao": "ṣemaḥ",
        "lexical": "broto, rebento.",
        "contexto": "Em Zacarias 6:12, o termo designa o personagem que edificará o templo.",
        "interpretacao": "A imagem vegetal, retomada de 3:8, ganha conteúdo messiânico pelo contexto de governo e construção; o substantivo não contém sozinho uma biografia do futuro rei.",
        "aplicacao": "A esperança cristã reconhece em Jesus o cumprimento da promessa e chama a comunidade a trabalhar por paz e fidelidade.",
        "fonte": "Léxico hebraico: https://biblehub.com/hebrew/6780.htm"
      },
      {
        "idioma": "Grego",
        "forma": "ἀρχιερεύς",
        "transliteracao": "archiereús",
        "lexical": "sumo sacerdote.",
        "contexto": "Hebreus 6:20 aplica o título a Jesus em associação com Melquisedeque.",
        "interpretacao": "É o título sacerdotal grego do argumento de Hebreus; sua relação com Zacarias é uma conexão canônica, não tradução de um vocábulo em Zacarias 6.",
        "aplicacao": "A mediação de Cristo fundamenta acesso confiante a Deus e serviço reconciliador.",
        "fonte": "Léxico de Hebreus 6:20: https://biblehub.com/lexicon/hebrews/6-20.htm"
      }
    ],
    "teologia": "O oráculo evita simplificar a esperança messiânica: o futuro governante edifica, reina e exerce sacerdócio, enquanto povos distantes se unem à obra. O Novo Testamento confessa essa convergência em Jesus por meio de diferentes textos e argumentos. O cumprimento cristológico deve preservar as etapas e vozes da Escritura.",
    "aplicacao": "A igreja não deve reivindicar poder político sacralizado. Cristo, Rei e Sacerdote, governa para a paz e abre acesso a Deus; seus seguidores servem sem confundir liderança espiritual com domínio coercitivo.",
    "conclusao": "A coroa de Josué é memorial de uma promessa ainda aberta. O Renovo edificará, reinará e estabelecerá conselho de paz; em Cristo, a igreja reconhece o Rei-Sacerdote e participa de uma esperança que alcança povos distantes.",
    "perguntas": [
      "Por que a coroa de Josué funciona como sinal, e não como coroação de um rei histórico?",
      "Que relação Zacarias estabelece entre governo, sacerdócio e paz?",
      "Como a igreja pode refletir o reinado de Cristo sem buscar poder coercitivo?"
    ]
  },
  {
    "numero": 10,
    "slug": "10-religiao-sem-justica-nao-agrada-a-deus",
    "titulo": "Religião sem Justiça não Agrada a Deus",
    "texto": "Zacarias 7:1–14",
    "aureoRef": "Tiago 1:27",
    "aureo": "A religião pura e imaculada para com Deus, o Pai, é esta: visitar os órfãos e as viúvas nas suas tribulações e guardar-se da corrupção do mundo.",
    "verdade": "Deus rejeita o formalismo religioso e requer do seu povo uma vida de verdadeira piedade, justiça e misericórdia.",
    "introducao": "Uma delegação pergunta se deve continuar jejuando nos meses que recordavam a queda de Jerusalém. A resposta de Deus desloca a discussão do calendário para a motivação e a ética. Jejuns praticados para si mesmos não substituem justiça, compaixão e obediência; os antigos profetas já haviam denunciado essa incoerência.",
    "contexto": "A pergunta ocorre no quarto ano de Dario, cerca de dois anos após as visões. Jejuns lembravam episódios da destruição de Jerusalém e do templo. A reconstrução estava avançando, e a comunidade precisava decidir como viver práticas de luto depois da mudança histórica. A resposta resgata o ensino profético anterior ao exílio.",
    "objetivos": [
      "Compreender a pergunta sobre os jejuns e sua memória histórica.",
      "Explicar a relação entre culto, justiça e misericórdia em Zacarias 7.",
      "Identificar como a recusa da palavra endurece a comunidade e produz consequências."
    ],
    "topicos": [
      {
        "titulo": "I — Consultando sacerdotes e profetas do Templo",
        "referencia": "Zacarias 7:1–6",
        "pontos": [
          {
            "titulo": "Assunto da profecia (vv.1–3)",
            "comentario": "Betel envia homens para consultar sacerdotes e profetas sobre o jejum do quinto mês. A pergunta é legítima, mas a resposta mostrará que o calendário não pode ser tratado isoladamente da fidelidade que o culto deveria formar.\n\nDeus pergunta se os jejuns eram realmente dirigidos a ele. A repetição “para mim?” expõe a possibilidade de práticas religiosas centradas na própria experiência, na identidade do grupo ou na manutenção de costume."
          },
          {
            "titulo": "Os jejuns dos setenta anos do cativeiro (vv.3b,5)",
            "comentario": "As práticas recordavam décadas de luto pelo desastre nacional. Agora que o retorno e a reconstrução avançam, a comunidade pergunta se deve mantê-las; o texto prepara uma resposta que passa pela ética, não apenas pela mudança de datas."
          }
        ]
      },
      {
        "titulo": "II — A justiça e a misericórdia que Deus requer",
        "referencia": "Zacarias 7:7–10",
        "pontos": [
          {
            "titulo": "O jejum dos remanescentes do cativeiro (vv.5,6)",
            "comentario": "As práticas recordavam décadas de luto pelo desastre nacional. Agora que o retorno e a reconstrução avançam, a comunidade pergunta se deve mantê-las; o texto prepara uma resposta que passa pela ética, não apenas pela mudança de datas. Os versículos 5 e 6 perguntam quem era o destinatário dessas práticas e mostram que sua observância não garantia fidelidade ao Senhor."
          },
          {
            "titulo": "O que aconteceu no passado? (v.7)",
            "comentario": "Antes da destruição, o Senhor já chamara o povo à obediência quando Jerusalém estava habitada e próspera. A crise não surgiu por falta de informação, mas por rejeitar repetidamente a palavra."
          },
          {
            "titulo": "O jejum que agrada a Deus (vv.9,10)",
            "comentario": "O povo recebe ordem de praticar julgamento verdadeiro, bondade e misericórdia. Viúva, órfão, estrangeiro e pobre representam pessoas vulneráveis cuja proteção revela se a justiça da aliança é concreta.\n\nO texto não condena todo jejum; rejeita sua separação da justiça. A prática pode expressar arrependimento e busca de Deus, mas torna-se vazia quando coexiste com opressão e dureza."
          }
        ]
      },
      {
        "titulo": "III — O perigo da religião sem transformação",
        "referencia": "Zacarias 7:11–14",
        "pontos": [
          {
            "titulo": "Eles rejeitaram a Deus e a sua Palavra (v.11)",
            "comentario": "Os antepassados recusaram ouvir, viraram as costas e taparam os ouvidos. A sequência retrata resistência deliberada e mostra que formalismo não nasce de ignorância neutra."
          },
          {
            "titulo": "Um coração duro (v.12)",
            "comentario": "O coração é comparado a pedra para expressar insensibilidade. A lei e os profetas eram meios de formar justiça; rejeitá-los rompeu a comunhão e tornou impossível responder à palavra."
          },
          {
            "titulo": "O desastre nacional (vv.13,14)",
            "comentario": "A dispersão e a desolação correspondem ao caminho escolhido. O juízo é apresentado como consequência histórica e pactual, não como sofrimento aleatório. A memória do exílio deve impulsionar uma comunidade que escuta."
          }
        ]
      }
    ],
    "lingua": [
      {
        "idioma": "Hebraico",
        "forma": "מִשְׁפָּט",
        "transliteracao": "mišpāṭ",
        "lexical": "julgamento, decisão, justiça ou ordem jurídica.",
        "contexto": "Zacarias 7:9 ordena que o povo pratique mišpāṭ verdadeiro.",
        "interpretacao": "A palavra inclui processo justo e relações ordenadas; no contexto, é inseparável de misericórdia e compaixão.",
        "aplicacao": "A fé pública se torna visível na imparcialidade e na proteção de pessoas vulneráveis.",
        "fonte": "BDB, entrada מִשְׁפָּט: https://biblehub.com/strongs/hebrew/4941.htm"
      }
    ],
    "teologia": "Zacarias articula culto e ética como partes da aliança. O Senhor não se deixa reduzir a destinatário de ritos, porque sua vontade alcança o tribunal, a economia e o cuidado do vulnerável. Tiago desenvolve uma preocupação convergente ao definir a religião por misericórdia e integridade.",
    "aplicacao": "Professores podem avaliar liturgia e serviço comunitário em conjunto: a celebração precisa formar justiça e cuidado. Jejum, oração e calendário são recursos legítimos quando conduzem à escuta e à transformação, não quando mascaram exploração.",
    "conclusao": "A pergunta sobre dias de jejum recebe uma resposta que examina a vida inteira. Deus busca um povo que escute, julgue com retidão e trate o vulnerável com compaixão; sem isso, rito e religião perdem seu propósito.",
    "perguntas": [
      "Que memórias coletivas os jejuns preservavam?",
      "Como a justiça verdadeira se torna observável na comunidade?",
      "Que práticas religiosas podem estar escondendo a recusa de ouvir?"
    ]
  },
  {
    "numero": 11,
    "slug": "11-o-deus-que-restaura-e-consola",
    "titulo": "O Deus que Restaura e Consola",
    "texto": "Zacarias 8:1–8, 18–23",
    "aureoRef": "Isaías 2:3a",
    "aureo": "E virão muitos povos e dirão: Vinde, subamos ao monte do Senhor, à casa do Deus de Jacó, para que nos ensine o que concerne aos seus caminhos, e andemos nas suas veredas.",
    "verdade": "Deus é fiel às suas promessas e assegura um futuro glorioso para Israel e para as nações sob o governo do Messias.",
    "introducao": "Zacarias 8 responde à memória da ruína com uma série de promessas. O Senhor volta a Sião, idosos sentam nas praças, crianças brincam e a cidade recebe o nome de fiel. A restauração não é apenas monumental: inclui segurança cotidiana, relações entre gerações e povos que buscam a presença de Deus.",
    "contexto": "A comunidade pós-exílica ainda lidava com escassez e insegurança. As lembranças dos jejuns do capítulo 7 dão lugar à promessa de dias em que luto se converterá em festa. A formulação profética alterna realidade presente e horizonte futuro, sustentando a perseverança no trabalho do templo e na vida comum.",
    "objetivos": [
      "Explicar a promessa do retorno de Deus a Sião.",
      "Relacionar restauração a segurança, verdade e paz social.",
      "Compreender a transformação dos jejuns e a peregrinação das nações."
    ],
    "topicos": [
      {
        "titulo": "I — A fidelidade de Deus na restauração de Sião",
        "referencia": "Zacarias 8:1–3",
        "pontos": [
          {
            "titulo": "O zelo de Javé por Sião (vv.1,2)",
            "comentario": "O zelo é apresentado como ardor comprometido. Deus promete retornar a Sião e habitar em Jerusalém; a mudança da cidade depende primeiro de sua presença, que restaura a vida coletiva."
          },
          {
            "titulo": "A indignação de Javé (v.2b)",
            "comentario": "A memória da ira não é apagada, mas a promessa mostra que o juízo não esgota o relacionamento pactual. Deus reúne seu povo do oriente e do ocidente, reafirmando fidelidade através da dispersão."
          }
        ]
      },
      {
        "titulo": "II — O jejum transformado em festa",
        "referencia": "Zacarias 8:4–17",
        "pontos": [
          {
            "titulo": "Velhos e velhas e crianças na cidade (8:4,5)",
            "comentario": "Idosos e crianças ocupam as praças sem medo. Essa cena de convivência cotidiana funciona como medida de paz mais concreta do que grandiosidade política: longevidade, infância protegida e espaço público seguro."
          },
          {
            "titulo": "Uma resposta aos incrédulos (v.6)",
            "comentario": "O Senhor pergunta se algo seria impossível para ele, diante da percepção humana de improbabilidade. A pergunta não despreza as dificuldades reais; reorienta a comunidade para a capacidade e a fidelidade divinas."
          },
          {
            "titulo": "O retorno dos judeus (vv.7,8)",
            "comentario": "A memória da ira não é apagada, mas a promessa mostra que o juízo não esgota o relacionamento pactual. Deus reúne seu povo do oriente e do ocidente, reafirmando fidelidade através da dispersão.\n\nO povo é chamado a fortalecer as mãos porque a promessa de bênção não dispensa trabalho. A antiga palavra de juízo e a nova promessa se relacionam com a conduta presente."
          }
        ]
      },
      {
        "titulo": "III — As nações buscando o Deus de Israel",
        "referencia": "Zacarias 8:18–23",
        "pontos": [
          {
            "titulo": "Última seção da mensagem (vv.18,19)",
            "comentario": "Os jejuns dos meses de calamidade tornam-se alegria e festas. A transformação não ridiculariza a memória; anuncia que Deus pode redimir o significado do passado e orientar o povo à verdade e à paz.\n\nA restauração requer verdade, justiça e recusa de juramentos falsos. A paz prometida assume forma institucional: as portas da cidade, lugar de decisões públicas, precisam refletir retidão."
          },
          {
            "titulo": "A promessa de Israel será extensiva às nações (vv.20–22)",
            "comentario": "Povos e habitantes de muitas cidades convidam uns aos outros a buscar o Senhor. Jerusalém torna-se centro de peregrinação porque ali se reconhece a presença divina, e não por imposição militar."
          },
          {
            "titulo": "A profecia é para o Milênio",
            "comentario": "A referência ao Reino Messiânico interpreta o horizonte futuro da passagem: povos e nações buscarão o Senhor e aprenderão seus caminhos. A leitura milenial é uma interpretação escatológica do conjunto das promessas bíblicas, não o significado lexical de uma palavra isolada; ela deve manter juntas a esperança para Israel, a participação das nações e o governo de Deus."
          },
          {
            "titulo": "A “orla da veste de um judeu” (v.23b)",
            "comentario": "A imagem de pessoas de diferentes línguas segurando a veste de um judeu comunica atração e desejo de acompanhar o povo de Deus. O número funciona como expressão de abundância; a passagem celebra um horizonte internacional."
          }
        ]
      }
    ],
    "lingua": [
      {
        "idioma": "Hebraico",
        "forma": "אֱמֶת",
        "transliteracao": "ʾĕmet",
        "lexical": "firmeza, confiabilidade, verdade.",
        "contexto": "Zacarias 8:3,16–19 liga verdade, cidade e práticas públicas.",
        "interpretacao": "O vocábulo pode comunicar tanto veracidade quanto confiabilidade. A restauração inclui instituições e relações dignas de confiança.",
        "aplicacao": "Uma comunidade que anuncia esperança deve ser reconhecida por fala verdadeira e decisões justas.",
        "fonte": "BDB, entrada אֱמֶת: https://biblehub.com/hebrew/571.htm"
      }
    ],
    "teologia": "A restauração de Sião é simultaneamente local e universal: Deus volta a uma cidade concreta, mas as nações passam a buscá-lo. A paz aparece no cotidiano, nas instituições e no culto. A promessa do Senhor fornece razão para trabalhar com coragem e viver de modo coerente.",
    "aplicacao": "Igrejas podem traduzir esperança em cuidado intergeracional, segurança, transparência e acolhimento de diferentes culturas. A promessa não autoriza triunfalismo; exige práticas que correspondam à cidade chamada fiel.",
    "conclusao": "O Deus que restaura não se limita a reparar edifícios. Ele devolve segurança às praças, alegria ao calendário e esperança às nações. Por isso, mãos cansadas podem ser fortalecidas para trabalhar por verdade e paz.",
    "perguntas": [
      "Que sinais de paz cotidiana aparecem na visão?",
      "Como preservar a memória do sofrimento sem permanecer preso ao luto?",
      "Que práticas podem tornar a comunidade atraente às nações?"
    ]
  },
  {
    "numero": 12,
    "slug": "12-o-messias-de-israel-em-zacarias",
    "titulo": "O Messias de Israel em Zacarias",
    "texto": "Zacarias 9:1, 9–10; 11:12–14; 13:7–9",
    "aureoRef": "Zacarias 12:10a",
    "aureo": "E sobre a casa de Davi e sobre os habitantes de Jerusalém derramarei o Espírito de graça e de súplicas; e olharão para mim, a quem traspassaram.",
    "verdade": "O Messias prometido veio para salvar e voltará em glória para julgar as nações e estabelecer o seu Reino.",
    "introducao": "Os oráculos reunidos nesta lição percorrem cenas contrastantes: o rei humilde que chega a Sião, o pastor avaliado por moedas de prata e o pastor ferido cuja dispersão precede purificação. Zacarias oferece retratos complementares de liderança, rejeição e sofrimento. Os evangelhos retomam essas imagens para interpretar a missão e a paixão de Jesus.",
    "contexto": "Zacarias 9–14 forma a segunda grande parte do livro e emprega oráculos de tom apocalíptico. As fronteiras exatas de autoria e data são debatidas, mas a leitura canônica os apresenta como continuidade da esperança de Sião. A geografia de 9:1–8 segue cidades da região; depois o foco recai no rei, nos pastores e na purificação do povo.",
    "objetivos": [
      "Analisar o juízo contra as nações vizinhas e a chegada do rei humilde.",
      "Entender as moedas de prata e a rejeição do pastor.",
      "Relacionar o pastor ferido à narrativa da paixão e à esperança de purificação."
    ],
    "topicos": [
      {
        "titulo": "I — O juízo sobre as nações vizinhas inimigas",
        "referencia": "Zacarias 9:1–8",
        "pontos": [
          {
            "titulo": "A sentença (9:1)",
            "comentario": "O oráculo anuncia uma palavra contra cidades e territórios ao norte e ao sul. Seus nomes situam a profecia no mapa político regional e mostram que a soberania de Deus alcança vizinhos de Israel, não somente Jerusalém."
          },
          {
            "titulo": "“Peso da palavra do Senhor contra a terra de Hadraque e Damasco” (9:1a)",
            "comentario": "A expressão “peso da palavra” ou oráculo de sentença introduz uma mensagem solene. O texto não festeja destruição por si mesma; confronta orgulho imperial e estabelece que as nações respondem ao Deus que governa a história."
          },
          {
            "titulo": "O cumprimento da profecia (9:2–6)",
            "comentario": "A seção culmina com o Senhor acampando ao redor de sua casa para que o opressor não passe. O anúncio equilibra juízo e proteção e prepara a chegada de um rei cuja maneira de governar contrasta com a violência imperial."
          }
        ]
      },
      {
        "titulo": "II — O Rei humilde e justo que viria",
        "referencia": "Zacarias 9:7–10",
        "pontos": [
          {
            "titulo": "Os remanescentes das nações vizinhas (9:7)",
            "comentario": "A trajetória do oráculo reconhece a sobrevivência de grupos e cidades que podem se tornar parte do povo. A esperança não é simplesmente apagar povos vizinhos, mas submetê-los a uma ordem justa sob o governo do Senhor."
          },
          {
            "titulo": "“E me acamparei ao redor da minha casa” (9:8)",
            "comentario": "A proteção divina precede a entrada do rei. A realeza prometida não se funda em acumulação bélica; ela responde ao desejo de segurança sem reproduzir a violência dos impérios."
          },
          {
            "titulo": "A chegada de um Rei diferente (9:9)",
            "comentario": "Sião é chamada a alegrar-se porque seu rei vem justo, vitorioso e humilde, montado num jumento. O animal sinaliza uma realeza diferente do cavalo de guerra. Mateus e João aplicam a imagem à entrada de Jesus em Jerusalém."
          },
          {
            "titulo": "O cumprimento da profecia (9:9–10)",
            "comentario": "O rei elimina carros e arcos de guerra e anuncia paz às nações. Seu domínio se estende de mar a mar. A universalidade do reino tem conteúdo pacificador, não mera expansão de território."
          }
        ]
      },
      {
        "titulo": "III — O Messias traído e o Pastor ferido",
        "referencia": "Zacarias 11:12–14; 13:7–9",
        "pontos": [
          {
            "titulo": "As trinta moedas (11:12)",
            "comentario": "O pastor recebe como pagamento trinta moedas de prata, valor que exprime desprezo no cenário da passagem. Mateus 27:9–10 retoma a imagem ao narrar o preço associado à traição de Jesus, conjugando motivos de Zacarias e Jeremias."
          },
          {
            "titulo": "Explicando a autoria da profecia (11:13)",
            "comentario": "O gesto de lançar o dinheiro no tesouro denuncia a avaliação aviltante do pastor e sua rejeição. A formulação do profeta não deve ser citada como se fosse literalmente a narrativa do evangelho; trata-se de correspondência temática e textual."
          },
          {
            "titulo": "O Pastor ferido (13:7)",
            "comentario": "A espada contra o pastor dispersa as ovelhas. Marcos 14:27 aplica a imagem à dispersão dos discípulos na paixão. A ferida do pastor não é glorificação da violência: expõe o custo da rejeição e inaugura uma crise que Deus tratará."
          },
          {
            "titulo": "Purificação de Israel (13:8,9)",
            "comentario": "O remanescente passa pelo fogo como metal refinado e invoca o nome do Senhor. A provação separa fidelidade de aparência; a promessa final estabelece uma relação pactual renovada entre Deus e seu povo."
          }
        ]
      }
    ],
    "lingua": [
      {
        "idioma": "Hebraico",
        "forma": "עָנִי",
        "transliteracao": "ʿānî",
        "lexical": "afligido, humilde ou pobre, conforme o contexto.",
        "contexto": "Zacarias 9:9 caracteriza o rei que vem a Sião; traduções podem usar “humilde” ou “pobre”.",
        "interpretacao": "O vocábulo aponta para condição humilde/afligida, enquanto a cena do jumento e o oráculo inteiro delineiam a realeza pacífica.",
        "aplicacao": "A autoridade de Cristo deve ser compreendida a partir de serviço e paz, não de ostentação coercitiva.",
        "fonte": "BDB, entrada עָנִי: https://biblehub.com/hebrew/6041.htm"
      },
      {
        "idioma": "Grego",
        "forma": "πραΰς",
        "transliteracao": "praýs",
        "lexical": "manso, gentil, humilde.",
        "contexto": "Mateus 21:5 usa a forma πραΰς ao citar a chegada do rei de Zacarias 9:9.",
        "interpretacao": "A palavra grega qualifica o rei na citação; não é termo do texto hebraico de Zacarias. A correspondência destaca o caráter humilde da realeza de Jesus.",
        "aplicacao": "A missão cristã testemunha o reino com mansidão e busca da paz.",
        "fonte": "Léxico de Mateus 21:5: https://biblehub.com/lexicon/matthew/21-5.htm"
      }
    ],
    "teologia": "O Messias de Zacarias reúne vitória e humildade, realeza e cuidado pastoral. A leitura cristã reconhece em Jesus o rei pacífico, o pastor rejeitado e o ferido; cada conexão surge de textos específicos do Novo Testamento. O sofrimento não anula sua autoridade, e sua autoridade não legitima violência humana.",
    "aplicacao": "A igreja ensina a cruz sem romantizar abuso e proclama a realeza de Cristo sem imitar impérios. Líderes são chamados a pastorear com serviço, a rejeitar avaliações mercenárias de pessoas e a cultivar comunidade que atravessa provações com esperança.",
    "conclusao": "Zacarias apresenta o Messias em imagens que se iluminam mutuamente: rei humilde, pastor rejeitado e ferido, agente de paz e purificação. A paixão de Jesus é lida pelos evangelhos à luz dessa esperança profética.",
    "perguntas": [
      "Como a montaria do rei redefine a expectativa de poder?",
      "O que a imagem das trinta moedas comunica sobre o valor atribuído ao pastor?",
      "Como anunciar a cruz sem normalizar sofrimento abusivo?"
    ]
  },
  {
    "numero": 13,
    "slug": "13-o-futuro-glorioso-de-israel-e-a-aparicao-do-messias",
    "titulo": "O Futuro Glorioso de Israel e a Aparição do Messias",
    "texto": "Zacarias 12:1–4, 8–10; 14:1–4, 8, 9, 16",
    "aureoRef": "Zacarias 14:16a",
    "aureo": "E acontecerá que todos os que restarem de todas as nações que vieram contra Jerusalém subirão de ano em ano para adorarem o Rei, o Senhor dos Exércitos.",
    "verdade": "No fim dos tempos, o Messias virá em glória para derrotar as nações inimigas, restaurar Israel e estabelecer o seu Reino de paz.",
    "introducao": "Os capítulos finais mostram Jerusalém cercada, socorrida e transformada. O dia do Senhor reúne juízo contra a confederação que ataca a cidade, lamento por aquele que foi traspassado, fontes de purificação e reconhecimento universal do Senhor como Rei. A linguagem apocalíptica exige humildade interpretativa: afirma esperança real sem oferecer cronograma simples dos eventos.",
    "contexto": "Zacarias 12–14 apresenta conflitos e imagens cósmicas ligados ao dia do Senhor. Jerusalém é simultaneamente cidade histórica e foco da esperança profética. Os povos que sobem à festa dos Tabernáculos em 14:16 retratam a adoração universal; a visão reúne continuidade da identidade de Israel e horizonte das nações.",
    "objetivos": [
      "Interpretar o cerco e a intervenção divina em Zacarias 12 e 14.",
      "Explicar o lamento por aquele que foi traspassado e a promessa de purificação.",
      "Compreender o Senhor como Rei universal e a adoração das nações."
    ],
    "topicos": [
      {
        "titulo": "I — O cerco de Jerusalém",
        "referencia": "Zacarias 12:1–4",
        "pontos": [
          {
            "titulo": "O Deus Todo-Poderoso fala (12:1)",
            "comentario": "O oráculo começa apresentando o Senhor como aquele que estendeu os céus, fundou a terra e formou o espírito humano. A criação fundamenta sua autoridade sobre Jerusalém e as nações; a cidade não está à mercê do acaso."
          },
          {
            "titulo": "Significado",
            "comentario": "Jerusalém torna-se taça que faz cambalear os povos e pedra que fere os que tentam movê-la. As metáforas descrevem a frustração do cerco e a reversão de expectativas, não uma promessa de invulnerabilidade política para qualquer projeto nacional."
          }
        ]
      },
      {
        "titulo": "II — A derrocada da confederação inimiga",
        "referencia": "Zacarias 12:2–4,9,10; 14:1–4",
        "pontos": [
          {
            "titulo": "O reverso da loucura e cegueira (12:4)",
            "comentario": "O ataque planejado contra Jerusalém se volta contra os próprios agressores. Loucura e cegueira dos cavalos dramatizam o colapso da força hostil. O texto atribui a reversão ao Senhor, não à superioridade moral automática dos habitantes."
          },
          {
            "titulo": "A interjeição “eis” (12:2,3; 14:1)",
            "comentario": "A interjeição apresenta acontecimentos como se estivessem diante do ouvinte e renova a atenção profética. A expressão “naquele dia”, recorrente nesses capítulos, agrupa ações decisivas de Deus sem necessariamente fornecer intervalos cronológicos."
          },
          {
            "titulo": "A expressão “naquele dia” (12:4; 14:4)",
            "comentario": "Zacarias 14 descreve saque, divisão da cidade e intervenção divina; a passagem não oculta o sofrimento antes do socorro. O Senhor sai para combater as nações e seus pés se firmam no monte das Oliveiras, imagem de intervenção soberana."
          },
          {
            "titulo": "A batalha final (12:9,10; 14:3,4)",
            "comentario": "O Senhor atinge os cavalos com pânico e seus cavaleiros com confusão. A imagem comunica que a superioridade militar não decide o resultado quando Deus age. O objetivo é consolar o povo ameaçado, não oferecer instrução de guerra.\n\nA casa de Davi e os habitantes de Jerusalém recebem força. Depois, o povo olha para aquele que foi traspassado e lamenta amargamente. A vitória é inseparável de reconhecimento e luto; o texto não celebra uma comunidade sem compunção.\n\nA divisão do monte e o vale de escape simbolizam uma rota preparada por Deus. As imagens descrevem transformação extraordinária da paisagem e libertação. Leituras escatológicas diferem sobre como relacioná-las a eventos futuros, mas todas devem preservar a confiança central no agir divino."
          }
        ]
      },
      {
        "titulo": "III — O futuro glorioso de Israel e a glória do Messias",
        "referencia": "Zacarias 14:8,9,16",
        "pontos": [
          {
            "titulo": "A fonte de águas vivas (14:8)",
            "comentario": "Rios fluem de Jerusalém em direções opostas, imagem de vida que alcança territórios além da cidade. A linguagem conecta água, fertilidade e renovação, motivos que a Escritura associa à presença de Deus."
          },
          {
            "titulo": "“O SENHOR será Rei sobre toda a terra” (14:9)",
            "comentario": "A confissão culminante elimina a divisão entre cultos rivais: o Senhor será um e seu nome um. A esperança é universal, mas não abstrata; as nações reconhecem o governo do Deus de Israel."
          },
          {
            "titulo": "As nações sobem para adorar (14:16)",
            "comentario": "Os sobreviventes das nações celebram a Festa dos Tabernáculos em Jerusalém. A festa recordava a provisão de Deus e agora se torna sinal de adoração mundial. A participação das nações não apaga a história de Israel; integra os povos ao reconhecimento do Rei."
          }
        ]
      }
    ],
    "lingua": [
      {
        "idioma": "Hebraico",
        "forma": "מַיִם חַיִּים",
        "transliteracao": "mayim ḥayyîm",
        "lexical": "águas vivas, água corrente ou fresca.",
        "contexto": "Zacarias 14:8 descreve águas vivas saindo de Jerusalém.",
        "interpretacao": "A expressão contrasta água corrente com água parada e, no contexto escatológico, comunica vida e renovação que procedem da cidade do Rei.",
        "aplicacao": "A esperança futura convida a igreja a antecipar vida, cuidado e reconciliação no presente.",
        "fonte": "Léxico hebraico, מַיִם e חַי: https://biblehub.com/hebrew/4325.htm ; https://biblehub.com/hebrew/2416.htm"
      },
      {
        "idioma": "Grego",
        "forma": "ἐκκεντέω (forma citada: ἐξεκέντησαν)",
        "transliteracao": "ekkentéō (exekéntēsan)",
        "lexical": "traspassar, perfurar.",
        "contexto": "João 19:37 cita Zacarias 12:10 ao narrar a lança que perfura Jesus.",
        "interpretacao": "O verbo grego é usado na citação joanina; o texto hebraico de Zacarias usa דָּקַר (dāqar). A conexão cristológica é explícita em João, mas cada forma pertence a seu idioma e contexto.",
        "aplicacao": "Contemplar o traspassado conduz ao luto pelo pecado e à esperança de purificação, não à exploração sensacionalista da violência.",
        "fonte": "Léxico grego: https://biblehub.com/strongs/new/greek/1574.htm"
      }
    ],
    "teologia": "O final de Zacarias articula eleição e alcance universal, juízo e purificação, sofrimento e reino. A imagem do traspassado é retomada no Evangelho de João; a confissão de que o Senhor reina sobre toda a terra orienta a esperança cristã. O gênero apocalíptico convida à confiança e à fidelidade, não à especulação que apaga o centro teológico.",
    "aplicacao": "A igreja pode ensinar a volta do Messias com sobriedade, consolar os que sofrem e denunciar a violência. A expectativa da adoração universal deve ampliar hospitalidade e missão, enquanto a promessa de juízo sustenta a busca por justiça sem vingança.",
    "conclusao": "Zacarias termina com Deus presente, o Messias reconhecido e as nações adorando. O caminho até esse futuro passa por cerco, lamento e purificação; por isso a esperança não nega a dor, mas afirma que o Senhor será Rei sobre toda a terra.",
    "perguntas": [
      "Como equilibrar continuidade de Israel e participação das nações?",
      "Que atitude o lamento por aquele que foi traspassado exige da comunidade?",
      "Como a esperança do Reino pode moldar a prática de justiça hoje?"
    ]
  }
];

export const LICOES_ADULTOS_2027 = li;
export const SERIE_ADULTOS_2027 = {
  titulo: 'Tornai para mim e Eu Tornarei para vós',
  subtitulo: 'Arrependimento, Restauração e o Reino de Cristo no Livro de Zacarias',
  trimestre: '1º Trimestre de 2027', comentarista: 'Esequias Soares', editora: 'CPAD',
  capa: '/images/licoes/capas/capa-adultos-1-trimestre-2027.jpeg',
  fontePdf: 'https://www.cpad.com.br/licoes-biblicas-professor-adultos-1-trimestre/p',
  descricao: 'Treze estudos bíblicos originais do BH Digital, organizados a partir das passagens e do percurso temático da revista Lições Bíblicas Adultos da CPAD. Referência bibliográfica: Esequias Soares, 1º trimestre de 2027. Este comentário não é texto oficial da CPAD nem do comentarista.'
};
