const poemasData = [
    {
        id: 1,
        title: "O Ensinamento",
        author: "Adélia Prado",
        authorAvatar: "assets/images/adelia_prado.jpg",
        narrator: "Matheus Parreira Machado",
        narratorAvatar: "https://placehold.co/100x100/dee2e6/343a40?text=MP",
        audioSrc: "assets/audio/poema1_ensinamento.m4a",
        text: "Minha mãe achava estudo<br>a coisa mais fina do mundo.<br>Não é.<br>A coisa mais fina do mundo é o sentimento.<br>Aquele dia de noite, o pai fazendo serão,<br>ela falou comigo:<br>'Coitado, até essa hora no serviço pesado'.<br>Arrumou pão e café,<br>deixou tacho no fogo com água quente.<br>Não me falou em amor.<br>Essa palavra de luxo."
    },
    {
        id: 2,
        title: "Cântico Negro",
        author: "José Regio",
        authorAvatar: "https://placehold.co/100x100/e9ecef/495057?text=JR",
        narrator: "Andrea Salerno",
        narratorAvatar: "https://placehold.co/100x100/dee2e6/343a40?text=AS",
        audioSrc: "",
        text: "'Vem por aqui' – dizem-me alguns com os olhos doces,<br>Estendendo-me os braços, e seguros<br>De que seria bom que eu os ouvisse<br>Quando me dizem: 'vem por aqui!'<br><br>Eu olho-os com olhos lassos,<br>(Há, nos olhos meus, ironias e cansaços)<br>E cruzo os braços,<br>E nunca vou por ali...<br><br>A minha glória é esta:<br>Criar desumanidade!<br>Não acompanhar ninguém.<br>– Que eu vivo com o mesmo sem-vontade<br>Com que rasguei o ventre à minha mãe.<br><br>Não, não vou por aí!<br>Só vou por onde<br>Me levam meus próprios passos...<br>Se ao que busco saber nenhum de vós responde,<br>Por que me repetis: 'vem por aqui!'?<br><br>Prefiro escorregar nos becos lamacentos,<br>Redemoinhar aos ventos,<br>Como farrapos, arrastar os pés sangrentos,<br>A ir por aí...<br><br>Se vim ao mundo, foi<br>Só para desflorar florestas virgens,<br>E desenhar meus próprios pés na areia inexplorada!<br>O mais que faço não vale nada.<br><br>Como, pois, sereis vós<br>Que me dareis impulsos, ferramentas e coragem<br>Para eu derrubar os meus obstáculos?...<br><br>Corre, nas vossas veias, sangue velho dos avós,<br>E vós amais o que é fácil!<br>Eu amo o Longe e a Miragem,<br>Amo os abismos, as torrentes, os desertos...<br><br>Ide! Tendes estradas,<br>Tendes jardins, tendes canteiros,<br>Tendes pátria, tendes tectos,<br>E tendes regras, e tratados, e filósofos, e sábios...<br><br>Eu tenho a minha Loucura!<br>Levanto-a, como um facho, a arder na noite escura,<br>E sinto espuma, e sangue, e cânticos nos lábios...<br><br>Deus e o Diabo é que guiam, mais ninguém.<br>Todos tiveram pai, todos tiveram mãe;<br>Mas eu, que nunca principio nem acabo,<br>Nasci do amor que há entre Deus e o Diabo.<br><br>Ah, que ninguém me dê piedosas intenções!<br>Ninguém me peça definições!<br>Ninguém me diga: 'vem por aqui'!<br><br>A minha vida é um vendaval que se soltou,<br>É uma onda que se alevantou,<br>É um átomo a mais que se animou...<br>Não sei por onde vou,<br>Não sei para onde vou –<br>Sei que não vou por aí!"
    },
    {
        id: 3,
        title: "Arribada",
        author: "João de Mello Macedo",
        authorAvatar: "https://placehold.co/100x100/e9ecef/495057?text=JD",
        narrator: "Pedro Spósito",
        narratorAvatar: "https://placehold.co/100x100/dee2e6/343a40?text=PS",
        audioSrc: "assets/audio/poema3_arribada.m4a",
        text: "Lá vem eles, lá vem,<br>trôpegos, marchando,<br>ao beijo emoliente da soalheira.<br>A comitiva reduzida,<br>não os anima o algazarreio das chamadas,<br>nem o toque dos berrantes,<br>nem os embala<br>a barbara melopéia dos aboios.<br>Caminham vagarosamente,<br>bois vadios, que se tresmalharam,<br>réses que as doenças retardaram<br>para essa marcha lúgubre e cansada....<br>Para essa marcha sem poesia,<br>No desconsolo e no silêncio da arribada...."
    },
    {
        id: 4,
        title: "Ora direis ouvir estrelas",
        author: "Olavo Bilac",
        authorAvatar: "assets/images/olavo_bilac.webp",
        narrator: "Célia Mazaro",
        narratorAvatar: "https://placehold.co/100x100/dee2e6/343a40?text=CM",
        audioSrc: "assets/audio/poema4_oradireisouvirestrelas.m4a",
        text: "'Ora (direis) ouvir estrelas! Certo<br>Perdeste o senso!' E eu vos direi, no entanto,<br>Que, para ouvi-las, muita vez desperto<br>E abro as janelas, pálido de espanto...<br><br>E conversamos toda a noite, enquanto<br>A via-láctea, como um pálio aberto,<br>Cintila. E, ao vir do sol, saudoso e em pranto,<br>Inda as procuro pelo céu deserto.<br><br>Direis agora: 'Tresloucado amigo!<br>Que conversas com elas? Que sentido<br>Tem o que dizem, quando estão contigo?'<br><br>E eu vos direi: 'Amai para entendê-las!<br>Pois só quem ama pode ter ouvido<br>Capaz de ouvir e de entender estrelas.'"
    },
    {
        id: 5,
        title: "Mal secreto",
        author: "Raimundo Correia",
        authorAvatar: "https://placehold.co/100x100/e9ecef/495057?text=RC",
        narrator: "Setimio Salerno Miguel",
        narratorAvatar: "https://placehold.co/100x100/dee2e6/343a40?text=SS",
        audioSrc: "",
        text: "Se a cólera que espuma, a dor que mora<br>N'alma, e destrói cada ilusão que nasce,<br>Tudo o que punge, tudo o que devora<br>O coração, no rosto se estampasse;<br><br>Se se pudesse, o espírito que chora,<br>Ver através da máscara da face,<br>Quanta gente, talvez, que inveja agora<br>Nos causa, então piedade nos causasse!<br><br>Quanta gente que ri, talvez, consigo<br>Guarda um atroz, recôndito inimigo,<br>Como invisível chaga cancerosa!<br><br>Quanta gente que ri, talvez existe,<br>Cuja ventura única consiste<br>Em parecer aos outros venturosa!"
    },
    {
        id: 6,
        title: "O tempo",
        author: "Mario Quintana",
        authorAvatar: "https://placehold.co/100x100/e9ecef/495057?text=MQ",
        narrator: "Ana Maria Martins",
        narratorAvatar: "https://placehold.co/100x100/dee2e6/343a40?text=AM",
        audioSrc: "",
        text: "A vida é o dever que nós trouxemos para fazer em casa.<br>Quando se vê, já são seis horas!<br>Quando se vê, já é sexta-feira!<br>Quando se vê, já é natal…<br>Quando se vê, já terminou o ano…<br>Quando se vê perdemos o amor da nossa vida.<br>Quando se vê passaram 50 anos!<br>Agora é tarde demais para ser reprovado…<br><br>Se me fosse dado um dia, outra oportunidade, eu nem olhava o relógio.<br>Seguiria sempre em frente e iria jogando pelo caminho a casca dourada e inútil das horas…<br>Seguraria o amor que está a minha frente e diria que eu o amo…<br><br>E tem mais: não deixe de fazer algo de que gosta devido à falta de tempo.<br>Não deixe de ter pessoas ao seu lado por puro medo de ser feliz.<br>A única falta que terá será a desse tempo que, infelizmente, nunca mais voltará."
    },
    {
        id: 7,
        title: "Estações",
        author: "Débora de Mello e Souza Hernandes",
        authorAvatar: "https://placehold.co/100x100/e9ecef/495057?text=DD",
        narrator: "Laís de Mello Arantes",
        narratorAvatar: "https://placehold.co/100x100/dee2e6/343a40?text=LD",
        audioSrc: "assets/audio/poema7_estações.m4a",
        text: "Poema em breve..."
    },
    {
        id: 8,
        title: "E ficou na saudade…",
        author: "Paulo Gama",
        authorAvatar: "https://placehold.co/100x100/e9ecef/495057?text=PG",
        narrator: "Rogério Barros Pinto",
        narratorAvatar: "https://placehold.co/100x100/dee2e6/343a40?text=RB",
        audioSrc: "",
        text: "Poema em breve..."
    },
    {
        id: 9,
        title: "O apanhador de desperdícios",
        author: "Manoel de Barros",
        authorAvatar: "assets/images/manoel_de_barros.jpg",
        narrator: "Emilia Raquel Mendes",
        narratorAvatar: "https://placehold.co/100x100/dee2e6/343a40?text=ER",
        audioSrc: "assets/audio/poema9_oapanhadordedesperdícios.m4a",
        text: "Uso a palavra para compor meus silêncios.<br>Não gosto das palavras<br>fatigadas de informar.<br>Dou mais respeito<br>às que vivem de barriga no chão<br>tipo água pedra sapo.<br>Entendo bem o sotaque das águas<br>Dou respeito às coisas desimportantes<br>e aos seres desimportantes.<br>Prezo insetos mais que aviões.<br>Prezo a velocidade<br>das tartarugas mais que a dos mísseis.<br>Tenho em mim um atraso de nascença.<br>Eu fui aparelhado<br>para gostar de passarinhos.<br>Tenho abundância de ser feliz por isso.<br>Meu quintal é maior do que o mundo.<br>Sou um apanhador de desperdícios:<br>Amo os restos<br>como as boas moscas.<br>Queria que a minha voz tivesse um formato<br>de canto.<br>Porque eu não sou da informática:<br>eu sou da invencionática.<br>Só uso a palavra para compor meus silêncios."
    },
    {
        id: 10,
        title: "Viração",
        author: "Mário Quintana",
        authorAvatar: "https://placehold.co/100x100/e9ecef/495057?text=MQ",
        narrator: "Dôra Borges",
        narratorAvatar: "https://placehold.co/100x100/dee2e6/343a40?text=DB",
        audioSrc: "",
        text: "Voa um par de andorinhas, fazendo verão.<br>E vem uma vontade de rasgar velhas cartas,<br>velhos poemas, velhas contas recebidas.<br>Vontade de mudar de camisa,<br>por fora e por dentro... vontade...<br>Para quê esse pudor de certas palavras?...<br>Vontade de amar, simplesmente."
    },
    {
        id: 11,
        title: "Vaca Estrela e Boi Fubá",
        author: "Patativa do Assaré",
        authorAvatar: "https://placehold.co/100x100/e9ecef/495057?text=PD",
        narrator: "Armando Fernandes Filho",
        narratorAvatar: "https://placehold.co/100x100/dee2e6/343a40?text=AF",
        audioSrc: "",
        text: "Seu doutor, me dê licença<br>Pra minha história contar<br>Hoje eu tô na terra estranha<br>É bem triste o meu penar<br>Mas já fui muito feliz<br>Vivendo no meu lugar<br>Eu tinha cavalo bom<br>E gostava de campear<br>E todo dia aboiava<br>Na porteira do curral:<br>Ê ê ê ê la a a a a<br>Ê ê ê ê Vaca Estrela<br>Ô ô ô ô Boi Fubá<br><br>Eu sou filho do Nordeste<br>Não nego meu naturá<br>Mas uma seca medonha<br>Me tangeu de lá pra cá<br>Lá eu tinha o meu gadinho<br>Num é bom nem imaginar<br>Minha linda Vaca Estrela<br>E o meu belo Boi Fubá<br>Quando era de tardezinha<br>Eu começava a aboiar:<br>Ê ê ê ê la a a a a<br>Ê ê ê ê Vaca Estrela<br>Ô ô ô ô Boi Fubá<br><br>Aquela seca medonha<br>Fez tudo se atrapalhar<br>Não nasceu capim no campo<br>Para o gado sustentar<br>O sertão esturricou<br>Fez os açude secar<br>Morreu minha Vaca Estrela<br>Já acabou meu Boi Fubá<br>Perdi tudo quanto tinha<br>Nunca mais pude aboiar:<br>Ê ê ê ê la a a a a<br>Ê ê ê ê Vaca Estrela<br>Ô ô ô ô Boi Fubá<br><br>Hoje nas terra do sul<br>Longe do torrão natá<br>Quando eu vejo em minha frente<br>Uma boiada passar<br>As água corre dos óio<br>Começo logo a chorá<br>Lembro a minha Vaca Estrela<br>E o meu lindo Boi Fubá<br>Com saudade do Nordeste<br>Dá vontade de aboiar:<br>Ê ê ê ê la a a a a<br>Ê ê ê ê Vaca Estrela<br>Ô ô ô ô Boi Fubá"
    },
    {
        id: 12,
        title: "Em linha reta",
        author: "Alvaro de Campos",
        authorAvatar: "assets/images/alvaro_de_campos.gif",
        narrator: "Darlan Alcantra de Padua",
        narratorAvatar: "https://placehold.co/100x100/dee2e6/343a40?text=DA",
        audioSrc: "assets/audio/poema12_emlinhareta.webm",
        text: "Nunca conheci quem tivesse levado porrada.<br>Todos os meus conhecidos têm sido campeões em tudo.<br><br>E eu, tantas vezes reles, tantas vezes porco, tantas vezes vil,<br>Eu tantas vezes irrespondivelmente parasita,<br>Indesculpavelmente sujo,<br>Eu, que tantas vezes não tenho tido paciência para tomar banho,<br>Eu, que tantas vezes tenho sido ridículo, absurdo,<br>Que tenho enrolado os pés publicamente nos tapetes das etiquetas,<br>Que tenho sido grotesco, mesquinho, submisso e arrogante,<br>Que tenho sofrido enxovalhos e calado,<br>Que quando não tenho calado, tenho sido mais ridículo ainda;"
    },
    {
        id: 13,
        title: "Motivo",
        author: "Cecília Meireles",
        authorAvatar: "assets/images/cecilia_meireles.jpg",
        narrator: "Maria Silvia Rodrigues Alves",
        narratorAvatar: "https://placehold.co/100x100/dee2e6/343a40?text=MS",
        audioSrc: "assets/audio/poema13_motivo.m4a",
        text: "Eu canto porque o instante existe<br>e a minha vida está completa.<br>Não sou alegre nem sou triste:<br>sou poeta.<br><br>Irmão das coisas fugidias,<br>não sinto gozo nem tormento.<br>Atravesso noites e dias<br>no vento.<br><br>Se desmorono ou se edifico,<br>se permaneço ou me desfaço,<br>— não sei, não sei. Não sei se fico<br>ou passo.<br><br>Sei que canto. E a canção é tudo.<br>Tem sangue eterno a asa ritmada.<br>E um dia sei que estarei mudo:<br>— mais nada."
    }
];
