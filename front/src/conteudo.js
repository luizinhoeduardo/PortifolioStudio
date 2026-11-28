// ============================================================================
//  ARQUIVO ÚNICO DE CONTEÚDO DO SITE — edite aqui no Visual Studio Code.
//  Procure os campos vazios ("") e escreva entre as aspas. (Dica: Ctrl+F e busque "")
//
//  O que você escreve aqui aparece dentro da caixa "Sua resposta" de cada seção (nas
//  seções "Registros", aparece acima da lista). Além disso, o aluno
//  continua podendo escrever, anexar imagens/arquivos e se identificar direto
//  no site (isso fica salvo no banco, como antes).
//
//  - Texto em várias linhas: troque as aspas "" por crases ``. Links (https://...)
//    escritos no texto viram clicáveis sozinhos.
//  - Imagens (opcional): ponha os arquivos em  front/public/imagens/  e, dentro da
//    seção, acrescente a linha:  imagens: ['foto1.png', 'foto2.jpg'],
//  - Seção 'Bimestral': já vem com 4 campos, um para cada bimestre (1º, 2º, 3º e 4º).
//    Preencha cada um; deixe "" nos bimestres que não quiser preencher.
//  - tipo: 'Anual' = um registro por ano · 'Bimestral' = um por bimestre ·
//    'Registros' = o aluno pode cadastrar vários registros no site.
// ============================================================================

// ----------------------------------------------------------------------------
// SITE: textos gerais (cabeçalho, tela inicial e rodapé)
// ----------------------------------------------------------------------------
export const site = {
  titulo: 'Meu Portfólio Digital',
  boasVindas: "",
  rodape: 'SESI SENAI · Portfólio Digital',
}

// Nomes das abas dos bimestres (seções 'Bimestral')
export const bimestres = ['1º Bimestre', '2º Bimestre', '3º Bimestre', '4º Bimestre']

// ----------------------------------------------------------------------------
// CURSOS > ÁREAS/MATÉRIAS > SEÇÕES
// ----------------------------------------------------------------------------
export const cursos = [
  // ============================================================================
  // 1) SESI
  // ============================================================================
  {
    id: 'sesi',
    nome: 'SESI',
    descricao: "",
    tituloAreas: 'Áreas do conhecimento',
    areas: [
      // ----- SESI › Linguagens e suas Tecnologias -----
      {
        id: 'linguagens',
        nome: 'Linguagens e suas Tecnologias',
        secoes: [
          {
            id: 'quem',
            titulo: 'Quem Sou Eu?',
            tipo: 'Anual',
            conteudo: "Meu nome é Luiz Eduardo, sou da escola SESI SENAI Benedito Bentes. Estudo no 3º Ano D, no itinerário formativo de nformática para Internet. Reflexão Pessoal:Minha meta é dar orgulho para minha família, seguir minha carreira na área da Tecnologia da Informação e construir meu patrimônio sozinho.",
          },
          {
            id: 'fund',
            titulo: 'Fundamentos Teóricos',
            tipo: 'Bimestral',
            conteudo: [
              "Neste bimestre, aprendi sobre o Barroco do século XVII e o conflito entre o sagrado e o profano. Estudei figuras de linguagem, como antítese, paradoxo e hipérbole, além de analisar poesias de Gregório de Matos e sermões do Padre Antônio Vieira. As atividades em sala e as leituras em casa me ajudaram a entender melhor o conteúdo.", // 1º Bimestre
              "Neste bimestre, aprendi sobre o Romantismo brasileiro e sua importância para a valorização da identidade nacional após a Independência. Também estudei os gêneros textuais literários e jornalísticos, entendendo suas funções e como transmitem informações. Em Inglês, trabalhei temas como mulher, liberdade e sociedade, ampliando meu vocabulário e minha compreensão sobre as mudanças nos direitos e no papel das pessoas na sociedade.", // 2º Bimestre
              "Neste bimestre, aprendi as regras do uso dos quatro tipos de porquês e entendi a diferença entre eles. Estudei quando usar cada um em perguntas, respostas e explicações. Por meio de exemplos e exercícios em sala, consegui compreender melhor a teoria e colocar o conteúdo em prática, melhorando minha escrita e evitando erros na comunicação.", // 3º Bimestre
              "Neste bimestre, aprendi técnicas de redação sobre os temas de saúde e educação, entendendo melhor os problemas que afetam a sociedade brasileira. Estudei como introduzir um tema, desenvolver argumentos com boas justificativas e apresentar propostas de intervenção para buscar soluções. Com as explicações e atividades feitas em sala, consegui entender melhor como organizar minhas ideias, escrever com mais clareza e construir uma redação bem estruturada.", // 4º Bimestre
            ],
          },
          {
            id: 'part',
            titulo: 'Participação em Sala de Aula',
            tipo: 'Bimestral',
            conteudo: [
              "Neste bimestre, estudamos o Barroco e o conflito entre o sagrado e o profano. O que mais me chamou a atenção foi como os autores mostravam seus sentimentos e dúvidas nas obras. As aulas sobre as poesias de Gregório de Matos e os sermões do Padre Antônio Vieira me ajudaram a entender melhor o conteúdo. Também aprendi sobre a antítese e o paradoxo, que aparecem no nosso dia a dia, como quando falamos “estou morrendo de rir” para mostrar que achamos algo muito engraçado.", // 1º Bimestre
              "Neste bimestre, aprendi a escrever textos dissertativo-argumentativos, organizando melhor minhas ideias e defendendo minhas opiniões. Também estudei como usar argumentos, exemplos e conectivos para deixar o texto mais claro e convencer o leitor. Percebi que essas habilidades são importantes tanto nas redações quanto no dia a dia, quando precisamos expressar nossas opiniões.", // 2º Bimestre
              "Neste bimestre, estudamos interpretação de textos, figuras de linguagem e redação. O que mais me chamou a atenção foi perceber que um texto pode ter diferentes sentidos dependendo da intenção de quem escreve. As atividades com crônicas e propagandas me ajudaram a entender melhor como os autores tentam passar suas mensagens. Também aprendi sobre metáfora e ironia, que usamos no dia a dia, como quando fazemos uma brincadeira para expressar uma opinião ou dizer algo de forma indireta.", // 3º Bimestre
              "Neste bimestre, estudamos interpretação de textos, figuras de linguagem e redação sobre Saúde e Educação. O que mais me chamou a atenção foi entender como as palavras podem mudar o sentido de uma mensagem. As propagandas e os debates em sala ajudaram no meu aprendizado. Também aprendi sobre metáfora e ironia, que posso usar no dia a dia para entender melhor notícias, propagandas e brincadeiras.", // 4º Bimestre
            ],
          },
          {
            id: 'proj',
            titulo: 'Projetos e Trabalhos Desenvolvidos',
            tipo: 'Bimestral',
            conteudo: [
              "", // 1º Bimestre
              "", // 2º Bimestre
              "", // 3º Bimestre
              "", // 4º Bimestre
            ],
          },
          {
            id: 'crit',
            titulo: 'Reflexão Crítica',
            tipo: 'Anual',
            conteudo: "Neste ano, aprendi sobre literatura, interpretação de textos e redação. Melhorei minha escrita e minha forma de expressar opiniões. Ainda preciso melhorar minha argumentação, mas aprendi que, com esforço e paciência, posso superar minhas dificuldades.",
          },
          {
            id: 'con',
            titulo: 'Conexões Interdisciplinares',
            tipo: 'Anual',
            conteudo: "Aprendi que Língua Portuguesa se relaciona com outras matérias, como História e Inglês. Os estudos sobre literatura, sociedade, saúde e educação me ajudaram a compreender melhor o mundo e os problemas da sociedade.",
          },
          {
            id: 'vida',
            titulo: 'Aprendizados da Escola para a Vida',
            tipo: 'Anual',
            conteudo: "A escola me ensinou a ter mais responsabilidade, respeitar opiniões diferentes e me comunicar melhor. Também aprendi a enfrentar dificuldades sem desistir, habilidades que serão importantes no meu futuro pessoal e profissional.",
          },
        ],
      },

      // ----- SESI › Ciências da Natureza e suas Tecnologias -----
      {
        id: 'natureza',
        nome: 'Ciências da Natureza e suas Tecnologias',
        secoes: [
          {
            id: 'quem',
            titulo: 'Quem Sou Eu?',
            tipo: 'Anual',
            conteudo: "Meu nome é Luiz Eduardo, sou da escola SESI SENAI Benedito Bentes. Estudo no 3º Ano D, no itinerário formativo de nformática para Internet.  Reflexão Pessoal   Minha meta é dar orgulho para minha família, seguir minha carreira na área da Tecnologia da Informação e construir meu patrimônio sozinho. ",
          },
          {
            id: 'fund',
            titulo: 'Fundamentos Teóricos',
            tipo: 'Bimestral',
            conteudo: [
              "Neste bimestre, aprendi como algumas características são passadas dos pais para os filhos e como funciona a probabilidade genética. Também estudei as cargas elétricas positivas e negativas e entendi por que elas podem se atrair ou se repelir. Gostei de aprender esses assuntos, pois consegui entender melhor como a genética funciona e como a eletricidade está presente no nosso dia a dia.", // 1º Bimestre
              "Neste segundo bimestre, aprendi sobre pH, neutralização, radiações alfa, beta e gama e mutações genéticas. Entendi como identificar se uma substância é ácida ou básica e como as radiações são diferentes. Também aprendi que as mutações podem causar mudanças no DNA e influenciar as características dos seres vivos. Esses assuntos me ajudaram a entender melhor como a química e a genética estão presentes no nosso dia a dia.", // 2º Bimestre
              "Neste bimestre, aprendi sobre biocombustíveis e campos magnéticos. Entendi como os biocombustíveis podem ser feitos a partir de matéria orgânica e ajudar o meio ambiente. Também aprendi como funciona o magnetismo e como as linhas de campo mostram a influência dos ímãs. Achei interessante perceber como esses assuntos estão presentes no nosso dia a dia, tanto na produção de energia quanto no funcionamento de alguns aparelhos.", // 3º Bimestre
              "Neste bimestre, aprendi que a biotecnologia usa seres vivos e a ciência para criar soluções que ajudam as pessoas. Vi que ela está presente na produção de vacinas, remédios e alimentos. Também entendi que ela pode ajudar na saúde e no meio ambiente, mostrando como a ciência faz parte da nossa vida e pode trazer melhorias para a sociedade.", // 4º Bimestre
            ],
          },
          {
            id: 'part',
            titulo: 'Participação em Sala de Aula',
            tipo: 'Bimestral',
            conteudo: [
              "Neste bimestre, estudamos o dna, o rna, a síntese de proteínas e a radioatividade. O que mais me chamou a atenção foi entender como o dna guarda as informações genéticas e como elas são utilizadas na produção de proteínas. Também aprendi que a radioatividade libera energia e possui aplicações na medicina. Esses assuntos me ajudaram a compreender melhor o funcionamento do corpo humano e como a radiação pode ser utilizada no dia a dia, principalmente em exames e tratamentos médicos.", // 1º Bimestre
              "Neste segundo bimestre, aprendi sobre a importância das vacinas, da prevenção de doenças e do saneamento básico para cuidar da nossa saúde. Também estudei os ácidos, as bases, os óxidos e como acontece a neutralização. O que mais me chamou a atenção foi perceber como esses assuntos estão presentes no nosso dia a dia, desde a prevenção de doenças até os produtos que usamos em casa.", // 2º Bimestre
              "Neste bimestre, aprendi sobre eletroímãs, motores elétricos, geradores e combustíveis fósseis. O que mais me chamou a atenção foi entender como a eletricidade e os combustíveis são importantes no nosso dia a dia. Também percebi a importância de buscar fontes de energia menos prejudiciais ao meio ambiente. ", // 3º Bimestre
              "Nas aulas, aprendi como a biotecnologia está presente no nosso dia a dia. O que mais me chamou a atenção foi descobrir que ela é usada na produção de vacinas, remédios e alimentos. As explicações do professor me ajudaram a entender melhor o assunto. Percebi que a biotecnologia é importante porque pode ajudar a prevenir doenças, melhorar a qualidade dos alimentos e facilitar a vida das pessoas.", // 4º Bimestre
            ],
          },
          {
            id: 'proj',
            titulo: 'Projetos e Trabalhos Desenvolvidos',
            tipo: 'Bimestral',
            conteudo: [
              "", // 1º Bimestre
              "", // 2º Bimestre
              "", // 3º Bimestre
              "", // 4º Bimestre
            ],
          },
          {
            id: 'crit',
            titulo: 'Reflexão Crítica',
            tipo: 'Anual',
            conteudo: "Ao longo do ano, tive algumas dificuldades para entender certos assuntos, mas fui aprendendo aos poucos com as aulas e atividades. Percebi que preciso prestar mais atenção, estudar em casa e perguntar quando tiver dúvidas. Essas dificuldades me ensinaram que nem sempre vou entender tudo de primeira, mas que, com paciência e esforço, consigo melhorar.",
          },
          {
            id: 'con',
            titulo: 'Conexões Interdisciplinares',
            tipo: 'Anual',
            conteudo: "Durante o ano, percebi que as matérias têm muita relação entre si. A Biologia e a Química se conectam quando estudamos o dna e as mutações genéticas, enquanto a Física ajuda a entender a eletricidade, o magnetismo e a produção de energia. Também vi como esses assuntos estão ligados à saúde e ao meio ambiente, mostrando que o que aprendemos na escola faz parte da nossa vida.",
          },
          {
            id: 'vida',
            titulo: 'Aprendizados da Escola para a Vida',
            tipo: 'Anual',
            conteudo: "A escola me ensinou muitas coisas que vão além das matérias, como respeitar as pessoas, ter responsabilidade e não desistir diante das dificuldades. Aprendi que cada desafio é uma oportunidade de melhorar e que ouvir outras opiniões também é importante. Acredito que esses aprendizados vão me ajudar a tomar decisões, conviver melhor com as pessoas e me preparar para o futuro, tanto nos estudos quanto no trabalho.",
          },
        ],
      },

      // ----- SESI › Ciências Humanas e Sociais Aplicadas -----
      {
        id: 'humanas',
        nome: 'Ciências Humanas e Sociais Aplicadas',
        secoes: [
          {
            id: 'quem',
            titulo: 'Quem Sou Eu?',
            tipo: 'Anual',
            conteudo: "",
          },
          {
            id: 'fund',
            titulo: 'Fundamentos Teóricos',
            tipo: 'Bimestral',
            conteudo: [
              "", // 1º Bimestre
              "", // 2º Bimestre
              "", // 3º Bimestre
              "", // 4º Bimestre
            ],
          },
          {
            id: 'part',
            titulo: 'Participação em Sala de Aula',
            tipo: 'Bimestral',
            conteudo: [
              "", // 1º Bimestre
              "", // 2º Bimestre
              "", // 3º Bimestre
              "", // 4º Bimestre
            ],
          },
          {
            id: 'proj',
            titulo: 'Projetos e Trabalhos Desenvolvidos',
            tipo: 'Bimestral',
            conteudo: [
              "", // 1º Bimestre
              "", // 2º Bimestre
              "", // 3º Bimestre
              "", // 4º Bimestre
            ],
          },
          {
            id: 'crit',
            titulo: 'Reflexão Crítica',
            tipo: 'Anual',
            conteudo: "",
          },
          {
            id: 'con',
            titulo: 'Conexões Interdisciplinares',
            tipo: 'Anual',
            conteudo: "",
          },
          {
            id: 'vida',
            titulo: 'Aprendizados da Escola para a Vida',
            tipo: 'Anual',
            conteudo: "",
          },
        ],
      },

      // ----- SESI › Matemática e suas Tecnologias -----
      {
        id: 'matematica',
        nome: 'Matemática e suas Tecnologias',
        secoes: [
          {
            id: 'quem',
            titulo: 'Quem Sou Eu?',
            tipo: 'Anual',
            conteudo: "Meu nome é Luiz Eduardo, sou da escola SESI SENAI Benedito Bentes. Estudo no 3º Ano D, no itinerário formativo de nformática para Internet.  Reflexão Pessoal   Minha meta é dar orgulho para minha família, seguir minha carreira na área da Tecnologia da Informação e construir meu patrimônio sozinho.",
          },
          {
            id: 'fund',
            titulo: 'Fundamentos Teóricos',
            tipo: 'Bimestral',
            conteudo: [
              "No primeiro bimestre, aprendi sobre o Princípio Fundamental da Contagem , que serve para descobrir quantas possibilidades existem em uma situação. Entendi melhor esse assunto com as atividades feitas em sala e os exercícios que resolvi em casa. Isso me ajudou a praticar e entender melhor o conteúdo, além de melhorar meus hábitos de estudo.", // 1º Bimestre
              "No segundo bimestre, estudei vários assuntos que chamaram minha atenção, principalmente a estatística, que ajuda a organizar e analisar dados para entender melhor as informações. Aprendi esse conteúdo por meio das atividades em sala de aula e dos exercícios que fazia em casa, o que me ajudou a praticar e melhorar meus hábitos de estudo.", // 2º Bimestre
              "No terceiro bimestre, revisamos alguns assuntos que já tínhamos estudado e aprendemos coisas novas, como o fluxograma, que foi o conteúdo de que mais gostei. Aprendi que ele ajuda a organizar as ideias e facilita a compreensão dos passos para resolver um problema. Entendi melhor esse assunto com as atividades feitas em sala de aula e os exercícios que resolvi em casa para praticar e melhorar meus estudos.", // 3º Bimestre
              "No quarto bimestre, além de rever alguns conteúdos, aprendi sobre matrizes, que foi um dos assuntos de que mais gostei. Entendi que elas servem para organizar números e dados em linhas e colunas, facilitando a resolução de problemas. Aprendi esse conteúdo com as atividades em sala de aula e praticando com exercícios em casa, o que me ajudou a entender melhor a matéria e a me preparar para questões do enem.", // 4º Bimestre
            ],
          },
          {
            id: 'part',
            titulo: 'Participação em Sala de Aula',
            tipo: 'Bimestral',
            conteudo: [
              "O que mais me chamou a atenção foi a Análise Combinatória, porque achei interessante aprender a calcular possibilidades e entender como cada fórmula funciona. O que mais me ajudou foram os exemplos que o professor passava no quadro, mostrando situações do dia a dia, e os exercícios no Teams. Aprendi que a permutação pode ser usada para organizar as peças do meu uniforme do sesi, o arranjo para criar senhas, em que a ordem dos números importa, e a combinação para escolher um grupo para fazer um trabalho, já que a ordem das pessoas não faz diferença.", // 1º Bimestre
              "O que mais me chamou a atenção foi a estatística, porque achei interessante aprender como ela ajuda a entender vários dados de forma mais simples. O que mais me ajudou foram os exemplos que o professor passava no quadro, mostrando situações do dia a dia, e os exercícios no Teams. Aprendi sobre moda, que é o valor que mais se repete, média, que é a soma dos valores dividida pela quantidade, e mediana, que é o valor que fica no meio. Posso usar esses conhecimentos no dia a dia para comparar notas, preços e outras informações.", // 2º Bimestre
              "Os assuntos mais discutidos em sala foram distância entre dois pontos e ponto médio. O que mais me chamou a atenção foi o ponto médio, porque achei interessante aprender a encontrar o ponto que fica no meio entre dois pontos. O que mais me ajudou foram os exemplos que o professor passava no quadro e os exercícios no teams. Aprendi que o ponto médio indica o centro de um segmento de reta, enquanto a distância entre dois pontos mostra o espaço entre eles. Posso usar esses conhecimentos para resolver questões de matemática e me preparar melhor para o enem.", // 3º Bimestre
              "Os assuntos mais discutidos em sala foram matrizes e suas operações. O que mais me chamou a atenção foram as matrizes, porque achei interessante aprender como elas ajudam a organizar números em linhas e colunas. O que mais me ajudou foram os exemplos que o professor passava no quadro e os exercícios no teams. Aprendi que as matrizes facilitam a organização dos dados e que suas operações permitem somar, subtrair e multiplicar números seguindo algumas regras. Esse conteúdo pode me ajudar a resolver questões de matemática e me preparar melhor para o enem.", // 4º Bimestre
            ],
          },
          {
            id: 'proj',
            titulo: 'Projetos e Trabalhos Desenvolvidos',
            tipo: 'Bimestral',
            conteudo: [
              "", // 1º Bimestre
              "", // 2º Bimestre
              "", // 3º Bimestre
              "", // 4º Bimestre
            ],
          },
          {
            id: 'crit',
            titulo: 'Reflexão Crítica',
            tipo: 'Anual',
            conteudo: "Durante o ano, tive dificuldades em alguns conteúdos e precisei me esforçar para entender melhor as matérias. Com as explicações dos professores e a prática dos exercícios, fui aprendendo a ter mais paciência e a não desistir quando algo parecia difícil. Ainda preciso melhorar minha concentração, estudar mais em casa e tirar dúvidas quando não entender alguma coisa.",
          },
          {
            id: 'con',
            titulo: 'Conexões Interdisciplinares',
            tipo: 'Anual',
            conteudo: "Percebi que os conteúdos que aprendemos na escola estão ligados a outras matérias e também ao nosso dia a dia. A estatística, por exemplo, ajuda a entender informações em gráficos e tabelas, enquanto a matemática pode ser usada em situações do cotidiano, como calcular gastos e organizar dados. Isso me fez perceber que o que aprendemos em sala pode ser útil em várias situações da vida.",
          },
          {
            id: 'vida',
            titulo: 'Aprendizados da Escola para a Vida',
            tipo: 'Anual',
            conteudo: "Ao longo do ano, aprendi que a escola não é só sobre estudar para as provas, mas também sobre ter responsabilidade, respeitar as pessoas e aprender a trabalhar em equipe. Os desafios me ensinaram a ter mais paciência, buscar soluções e não desistir tão fácil das coisas. Acredito que esses aprendizados vão me ajudar no futuro, tanto na minha vida pessoal quanto profissional, principalmente para enfrentar dificuldades e conviver melhor com outras pessoas.",
          },
        ],
      },
    ],
  },

  // ============================================================================
  // 2) SENAI
  // ============================================================================
  {
    id: 'senai',
    nome: 'SENAI',
    descricao: "",
    tituloAreas: 'Matérias',
    areas: [
      // ----- SENAI › Teste de Front-end -----
      {
        id: 'teste-front',
        nome: 'Teste de Front-end',
        secoes: [
          {
            id: 'projetos',
            titulo: 'Projetos Desenvolvidos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'codigos',
            titulo: 'Códigos Produzidos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'fotos',
            titulo: 'Registros Fotográficos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'videos',
            titulo: 'Vídeos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'relatorios',
            titulo: 'Relatórios Técnicos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'aprendizagens',
            titulo: 'Aprendizagens Construídas',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'competencias',
            titulo: 'Competências Desenvolvidas',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'autoavaliacao',
            titulo: 'Autoavaliação',
            tipo: 'Anual',
            conteudo: "",
          },
        ],
      },

      // ----- SENAI › Interação com APIs -----
      {
        id: 'interacao-apis',
        nome: 'Interação com APIs',
        secoes: [
          {
            id: 'projetos',
            titulo: 'Projetos Desenvolvidos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'codigos',
            titulo: 'Códigos Produzidos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'fotos',
            titulo: 'Registros Fotográficos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'videos',
            titulo: 'Vídeos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'relatorios',
            titulo: 'Relatórios Técnicos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'aprendizagens',
            titulo: 'Aprendizagens Construídas',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'competencias',
            titulo: 'Competências Desenvolvidas',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'autoavaliacao',
            titulo: 'Autoavaliação',
            tipo: 'Anual',
            conteudo: "",
          },
        ],
      },

      // ----- SENAI › Projeto de Front-end -----
      {
        id: 'projeto-front',
        nome: 'Projeto de Front-end',
        secoes: [
          {
            id: 'projetos',
            titulo: 'Projetos Desenvolvidos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'codigos',
            titulo: 'Códigos Produzidos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'fotos',
            titulo: 'Registros Fotográficos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'videos',
            titulo: 'Vídeos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'relatorios',
            titulo: 'Relatórios Técnicos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'aprendizagens',
            titulo: 'Aprendizagens Construídas',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'competencias',
            titulo: 'Competências Desenvolvidas',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'autoavaliacao',
            titulo: 'Autoavaliação',
            tipo: 'Anual',
            conteudo: "",
          },
        ],
      },

      // ----- SENAI › Projeto de Back-end -----
      {
        id: 'projeto-back',
        nome: 'Projeto de Back-end',
        secoes: [
          {
            id: 'projetos',
            titulo: 'Projetos Desenvolvidos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'codigos',
            titulo: 'Códigos Produzidos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'fotos',
            titulo: 'Registros Fotográficos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'videos',
            titulo: 'Vídeos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'relatorios',
            titulo: 'Relatórios Técnicos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'aprendizagens',
            titulo: 'Aprendizagens Construídas',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'competencias',
            titulo: 'Competências Desenvolvidas',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'autoavaliacao',
            titulo: 'Autoavaliação',
            tipo: 'Anual',
            conteudo: "",
          },
        ],
      },

      // ----- SENAI › Desenvolvimento de APIs -----
      {
        id: 'desenvolvimento-apis',
        nome: 'Desenvolvimento de APIs',
        secoes: [
          {
            id: 'projetos',
            titulo: 'Projetos Desenvolvidos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'codigos',
            titulo: 'Códigos Produzidos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'fotos',
            titulo: 'Registros Fotográficos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'videos',
            titulo: 'Vídeos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'relatorios',
            titulo: 'Relatórios Técnicos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'aprendizagens',
            titulo: 'Aprendizagens Construídas',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'competencias',
            titulo: 'Competências Desenvolvidas',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'autoavaliacao',
            titulo: 'Autoavaliação',
            tipo: 'Anual',
            conteudo: "",
          },
        ],
      },

      // ----- SENAI › Codificação de Back-end -----
      {
        id: 'codificacao-back',
        nome: 'Codificação de Back-end',
        secoes: [
          {
            id: 'projetos',
            titulo: 'Projetos Desenvolvidos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'codigos',
            titulo: 'Códigos Produzidos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'fotos',
            titulo: 'Registros Fotográficos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'videos',
            titulo: 'Vídeos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'relatorios',
            titulo: 'Relatórios Técnicos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'aprendizagens',
            titulo: 'Aprendizagens Construídas',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'competencias',
            titulo: 'Competências Desenvolvidas',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'autoavaliacao',
            titulo: 'Autoavaliação',
            tipo: 'Anual',
            conteudo: "",
          },
        ],
      },

      // ----- SENAI › Banco de Dados -----
      {
        id: 'banco-dados',
        nome: 'Banco de Dados',
        secoes: [
          {
            id: 'projetos',
            titulo: 'Projetos Desenvolvidos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'codigos',
            titulo: 'Códigos Produzidos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'fotos',
            titulo: 'Registros Fotográficos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'videos',
            titulo: 'Vídeos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'relatorios',
            titulo: 'Relatórios Técnicos',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'aprendizagens',
            titulo: 'Aprendizagens Construídas',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'competencias',
            titulo: 'Competências Desenvolvidas',
            tipo: 'Registros',
            conteudo: "",
          },
          {
            id: 'autoavaliacao',
            titulo: 'Autoavaliação',
            tipo: 'Anual',
            conteudo: "",
          },
        ],
      },
    ],
  },
]
