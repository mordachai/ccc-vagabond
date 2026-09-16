// One-off/maintenance generator for the Babele pt-BR translation files.
// Reads packs-src/* (source of truth) to confirm names still match, then
// writes translations/pt-BR/ccc-vagabond.{actors,items,journals}.json.
//
// Run with: node scripts/build/build-translations-pt-br.mjs

import fs from "node:fs";
import path from "node:path";
import * as yaml from "js-yaml";

const ROOT = path.resolve(import.meta.dirname, "..", "..");
const OUT_DIR = path.join(ROOT, "translations", "pt-BR");

function walk(dir) {
  let out = [];
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) out = out.concat(walk(p));
    else if (f.endsWith(".yml") && f !== "_Folder.yml") out.push(p);
  }
  return out;
}

function loadYml(p) {
  return yaml.load(fs.readFileSync(p, "utf8"));
}

// ---------------------------------------------------------------------------
// ACTORS
// ---------------------------------------------------------------------------

const ACTOR_TRANSLATIONS = {
  "Beating Heart": {
    name: "Coração Pulsante",
    description: "Coração gigante flutuando no meio da torre, longe demais para ataques corpo a corpo.",
    abilities: [
      { name: "Protegido", description: "Quando atacado, role a tabela @UUID[RollTable.lQQYwrB2lechcm7L]{Guardiões do Coração}. Role novamente se o Coração for atacado após sobreviver a um combate." },
    ],
  },
  "Christina - The Seductress": {
    name: "Christina - A Sedutora",
    description: "Que rosto tão bonito. Só um toque. Só um beijo. Só uma mordidinha, querido.",
    armorDescription: "como Armadura Leve",
    abilities: [
      { name: "Aura Encantadora", description: "Teste de Vontade ou fica incapaz de ferir Christina diretamente por um turno." },
    ],
    actions: [
      { name: "Mordida", note: "Ataque Corpo a Corpo", extraInfo: "Absorve 1d6 PV." },
      { name: "Garras", note: "Ataque Corpo a Corpo", extraInfo: "" },
      { name: "Alterar Forma", note: "Conjurar em Si Mesma", extraInfo: "Muda a aparência para se parecer com qualquer pessoa." },
      { name: "Sono", note: "Conjurar à Distância", extraInfo: "Adormece por Cd4 ou até ser sacudida por alguém gastando uma Ação para isso." },
    ],
  },
  "Count's Animated Armor": {
    name: "Armadura Animada do Conde",
    description: "Nenhuma palavra vem dessa armadura descascada, pintada de vermelho — apenas o ranger de aço contra aço.",
    abilities: [
      { name: "Armadura Animada", description: "Peças individuais podem agir por vontade própria. Independente de quantas partes estejam separadas, a Armadura Animada do Conde só pode fazer dois ataques/agarrões por turno." },
    ],
    actions: [
      { name: "Espadão x2", note: "Ataque Corpo a Corpo", extraInfo: "" },
      { name: "Fusão de Armadura x2", note: "Alvo Próximo | Reflexo", extraInfo: "Tenta se fundir com os personagens e quebrar seus ossos ou decapitá-los. Teste de Resistência para se libertar." },
    ],
  },
  "Dorothy - Spider Queen": {
    name: "Dorothy - Rainha Aranha",
    description: "O que foi, meus bebês? Sim, sim. Mamãe também sente.",
    armorDescription: "como Carapaça de Inseto",
    actions: [
      { name: "Mordida", note: "Ataque Corpo a Corpo", extraInfo: "Absorve 1d6 PV" },
      { name: "Mãe do Enxame", note: "", extraInfo: "Invoca um Enxame de Aranhas com centenas de aranhas comuns à sua disposição." },
      { name: "Teia", note: "Conjurar à Distância | Reflexo", extraInfo: "Atinge mais de um alvo se estiverem Próximos um do outro. Contido até se libertar com um Teste de Resistência." },
    ],
  },
  "Ghast Bride": {
    name: "Noiva Ghast",
    description: "DANCE COMIGO!",
    abilities: [
      { name: "Fedor de Carniça", description: "Criaturas vivas: passam em um Teste de Vontade na primeira vez que ficam Próximas ou ficam Impedidas em ataques e conjurações por 3 rodadas." },
    ],
    actions: [
      { name: "Garra", note: "Ataque Corpo a Corpo", extraInfo: "Causa Paralisia por C4D" },
      { name: "Mordida", note: "", extraInfo: "" },
    ],
  },
  "Sister Geraldine - Fallen Nun": {
    name: "Irmã Geraldine - Freira Caída",
    description: "Silêncio. Apenas órbitas vazias encarando através da sua alma.",
    armorDescription: "como Aura Sombria",
    abilities: [
      { name: "Aura Terrível", description: "Clérigos e outros conjuradores divinos\nClérigos e outros conjuradores divinos devem fazer um Teste de Vontade antes de conjurar uma magia em sua presença." },
    ],
    actions: [
      { name: "Mordida", note: "Ataque Corpo a Corpo | Reflexo", extraInfo: "Absorve 1D6 PV" },
      { name: "Garra", note: "Ataque Corpo a Corpo", extraInfo: "" },
      { name: "Paralisar Pessoa", note: "Conjurar à Distância | Vontade", extraInfo: "Paralisa o personagem, Adiciona +1 ao Nível de Estresse. Tentará morder no próximo turno." },
    ],
  },
  "Spider Swarm": {
    name: "Enxame de Aranhas",
    description: "Milhares de pernas, centenas de pinças, todas mordendo por Mamãe.",
    actions: [
      { name: "Mordidas", note: "", extraInfo: "Causa Envenenado por Cd4." },
    ],
  },
  "The Count": {
    name: "O Conde",
    description: "(Metamorfo) Morto-vivo inteligente e sanguessuga que carrega a maldição do vampirismo.",
    senses: "Visão no Escuro, Telepatia",
    armorDescription: "como Placa (+1)",
    abilities: [
      { name: "Proteção Mágica II", description: "Testes de Conjuração que o incluem como Alvo têm uma penalidade de d6." },
      { name: "Mudar de Forma", description: "Pode usar sua Ação para se transformar em morcego, coruja, rato ou lobo. Geralmente faz isso para recuar." },
      { name: "Hipersensibilidade à Luz Solar", description: "Está Queimando (d8) enquanto iluminado pelo Sol." },
      { name: "Vampírico", description: "Regenera 3 PV no início do seu Turno, a menos que esteja sob luz solar. Se for morto, se reforma em seu local de descanso após 1 Dia, a menos que: Uma estaca de madeira seja cravada em seu coração; Ele morra sob luz solar ou encharcado em água benta; Ele consuma alho." },
    ],
    actions: [
      { name: "Enfeitiçar", note: "Conjurar, todos os Seres que possam vê-lo | Vontade", extraInfo: "O Alvo fica Enfeitiçado (Cd6) e deve fazer tudo o que puder para defender este Ser. Um Alvo que passar no Teste fica imune a isso por 1 Dia." },
      { name: "Ataque Múltiplo", note: "", extraInfo: "2x Garras e 1x Mordida" },
      { name: "Mordida", note: "Ataque Corpo a Corpo", extraInfo: "e este Ser é curado pelo dano causado. Um Ser que sofrer dano deste ataque deve passar em [Resistência] ou ser Amaldiçoado com Vampirismo." },
      { name: "Garra", note: "Ataque Corpo a Corpo", extraInfo: "" },
    ],
  },
  "The Count (Copy)": {
    name: "O Conde (Cópia)",
    description: "(Metamorfo) Morto-vivo inteligente e sanguessuga que carrega a maldição do vampirismo.",
    senses: "Visão no Escuro, Telepatia",
    armorDescription: "como Placa (+1)",
    abilities: [
      { name: "Proteção Mágica II", description: "Testes de Conjuração que o incluem como Alvo têm uma penalidade de d6." },
      { name: "Mudar de Forma", description: "Pode usar sua Ação para se transformar em morcego, coruja, rato ou lobo. Geralmente faz isso para recuar." },
      { name: "Hipersensibilidade à Luz Solar", description: "Está Queimando (d8) enquanto iluminado pelo Sol." },
      { name: "Vampírico", description: "Regenera 3 PV no início do seu Turno, a menos que esteja sob luz solar. Se for morto, se reforma em seu local de descanso após 1 Dia, a menos que: Uma estaca de madeira seja cravada em seu coração; Ele morra sob luz solar ou encharcado em água benta; Ele consuma alho." },
    ],
    actions: [
      { name: "Enfeitiçar", note: "Conjurar, todos os Seres que possam vê-lo | Vontade", extraInfo: "O Alvo fica Enfeitiçado (Cd6) e deve fazer tudo o que puder para defender este Ser. Um Alvo que passar no Teste fica imune a isso por 1 Dia." },
      { name: "Ataque Múltiplo", note: "", extraInfo: "2x Garras e 1x Mordida" },
      { name: "Mordida", note: "Ataque Corpo a Corpo", extraInfo: "e este Ser é curado pelo dano causado. Um Ser que sofrer dano deste ataque deve passar em [Resistência] ou ser Amaldiçoado com Vampirismo." },
      { name: "Garra", note: "Ataque Corpo a Corpo", extraInfo: "" },
    ],
  },
  "The Other Witch Left Hand": {
    name: "Mão Esquerda da Outra Bruxa",
    senses: "Cega",
    armorDescription: "como Pele Resistente",
    actions: [
      { name: "Agarrar", note: "Corpo a Corpo | Reflexo", extraInfo: "Role Resistência a cada turno para escapar. Amigos podem causar dor para ajudar a escapar." },
    ],
  },
  "The Other Witch": {
    name: "A Outra Bruxa",
    description: "Hehe! Terrivelmente tarde para andar por aí,\ncrianças.",
    abilities: [
      { name: "Metamorfose", description: "Pode se transformar em um gato preto à vontade" },
    ],
    actions: [
      { name: "Garra", note: "", extraInfo: "" },
      { name: "Gargalhada", note: "Todos que ouvirem | Vontade", extraInfo: "Todos os testes de habilidade baseados em Razão, Presença e Percepção ficam Impedidos" },
      { name: "Toque Gélido", note: "", extraInfo: "" },
      { name: "Praga", note: "Conjurar enquanto ataca | apenas Reflexo", extraInfo: "A Bruxa pode Impedir qualquer um teste na sequência" },
      { name: "Animar objeto", note: "", extraInfo: "Anima um único objeto inanimado para fazer sua vontade." },
      { name: "Ações da Cozinha", note: "Bruxa Gigante Colossal - Cega - não pode ser ferida - Nível de Estresse +2", extraInfo: "Role 1d4 ou escolha:" },
      { name: "1 - Golpe com uma concha", note: "Teste de Reflexo", extraInfo: "" },
      { name: "2 - Espalha pó de crescimento", note: "", extraInfo: "em um sapo ou aranha, dando à criatura um dado extra de dano e Impedindo Testes de Resistência contra ela pelo restante desta área. Pode ser enganada por coaxar imitado." },
      { name: "3 - Tateia em busca de um PJ", note: "", extraInfo: "Ataque ou esquive da mão ou seja jogado no caldeirão de cozinhar. Não consegue sentir a diferença entre uma pessoa e um sapo." },
      { name: "4 - Espalha pimenta por toda a bancada", note: "Teste de Resistência", extraInfo: "ou espirre, revelando exatamente onde você está." },
    ],
  },
  "The Other Witch Right Hand": {
    name: "Mão Direita da Outra Bruxa",
    senses: "Cega",
    armorDescription: "como Pele Resistente",
    actions: [
      { name: "Concha", note: "Corpo a Corpo", extraInfo: "" },
    ],
  },
  "Father Krystopher": {
    name: "Padre Krystopher",
    description: "Covarde e indeciso, só quer sair daqui.",
    abilities: [
      { name: "Bênção", description: "pode re-consagrar o Altar em 2d4 Turnos de oração ininterrupta. Se os PJs falharem em proteger: perde o Foco e precisa recomeçar, usando o mesmo Relógio de Progresso.\nPode criar Água Benta (uma poção) usando uma Ação, tem uma ação por turno." },
    ],
  },
  "Giant Raven": {
    name: "Corvo Gigante",
    description: "Dia terrível para chuva!",
    armorDescription: "como Penas",
    actions: [
      { name: "Garra", note: "Ataque Corpo a Corpo", extraInfo: "" },
      { name: "Bico", note: "Ataque Corpo a Corpo", extraInfo: "" },
      { name: "Agarrão", note: "Ataque Corpo a Corpo | Reflexo", extraInfo: "Teste de Resistência a cada turno para se libertar. O corvo atacará com o bico ou deixará o inimigo cair de grandes alturas após agarrá-lo." },
    ],
  },
  "Infant Raven": {
    name: "Corvo Infante",
    description: "Criança humanoide com cabeça e garras de corvo, coberta de muco amarelo, grasnando alto",
  },
  "Matilda": {
    name: "Matilda",
    description: "\"Vocês vieram —*hic*— me resgatar ou\nalgo assim?\"\n\nMeio adormecida e completamente bêbada. Bêbada demais para perceber o quão perigoso é este lugar. Insiste em ser carregada.",
    abilities: [
      { name: "Gritar a Plenos Pulmões", description: "" },
    ],
    actions: [
      { name: "Grito", note: "", extraInfo: "Ela vai chamar muita atenção indesejada dos captores." },
    ],
  },
  "The Baby": {
    name: "O Bebê",
    description: "Caso o bebê seja levado, ela começa a envelhecer rapidamente a cada sala inexplorada visitada. (Recém-nascida, Bebê, Criança pequena, Criança, Adolescente, Jovem adulta, Meia-idade, Idosa, Morta). O aumento ocorre quando os PJs percebem isso pela primeira vez. Ela chamará quem a pegou de \"Mamãe/Papai\" e quer receber um nome.",
    abilities: [
      { name: "Envelhecimento Rápido", description: "Envelhece rapidamente a cada sala inexplorada\nvisitada. Recém-nascida > Bebê > Criança pequena > Criança >\nAdolescente > Jovem adulta > Meia-idade > Idosa >\nMorta" },
    ],
  },
};

const ACTOR_MAPPING = {
  biography: "system.biography",
  description: "system.description",
  appearing: "system.appearing",
  senses: "system.senses",
  armorDescription: "system.armorDescription",
  abilities: {
    path: "system.abilities",
    converter: "structured",
    cardinality: "many",
    container: "array",
    mapping: { name: "name", description: "description" },
  },
  actions: {
    path: "system.actions",
    converter: "structured",
    cardinality: "many",
    container: "array",
    mapping: { name: "name", note: "note", extraInfo: "extraInfo" },
  },
};

function buildActors() {
  const files = walk(path.join(ROOT, "packs-src", "actors"));
  const names = new Set(files.map((f) => loadYml(f).name));
  for (const name of Object.keys(ACTOR_TRANSLATIONS)) {
    if (!names.has(name)) throw new Error(`actors: no source doc named "${name}" (translation is stale)`);
  }
  for (const name of names) {
    if (!ACTOR_TRANSLATIONS[name]) console.warn(`actors: "${name}" has no pt-BR translation yet`);
  }
  return {
    label: "Atores (pt-BR)",
    mapping: ACTOR_MAPPING,
    entries: ACTOR_TRANSLATIONS,
  };
}

// ---------------------------------------------------------------------------
// ITEMS
// ---------------------------------------------------------------------------

const STYLE_ATTR = 'style="font-style:normal;font-variant:normal;font-weight:normal;letter-spacing:normal;line-height:normal;orphans:2;text-align:-webkit-auto;text-indent:0px;text-transform:none;white-space:normal;widows:2;word-spacing:0px;-webkit-text-size-adjust:auto;-webkit-text-stroke-width:0px"';

const ITEM_TRANSLATIONS = {
  "Bride Cake Topper": {
    name: "Enfeite de Bolo da Noiva",
    description: `<p><span class="fontstyle0"><em>"Outro ingrediente para o poder da minha poção,</em></span></p><p><span class="fontstyle0"><em>A Rainha que vive na torre de glacê,</em></span> "</p><hr><p>Estatueta da Condessa retirada do bolo de casamento<br ${STYLE_ATTR}></p>`,
  },
  "Egg": {
    name: "Ovo",
    description: `<p><span class="fontstyle0"><em>"O Segundo de meus muitos pedidos,</em></span></p><p><span class="fontstyle0"><em>Adicione o ovo salpicado do ninho da mãe,</em></span><em> "</em></p><hr><p>Ovo do Corvo Gigante<br ${STYLE_ATTR}></p>`,
  },
  "Noose Rope": {
    name: "Corda de Forca",
    description: `<p><span class="fontstyle0"><em>"O próximo componente, se você ousar,</em></span></p><p><span class="fontstyle0"><em>O laço que enforcou a bela donzela,</em></span> "</p><hr><p>Corda de forca da Condessa morta<br ${STYLE_ATTR}></p>`,
  },
  "Pink Rue": {
    name: "Arruda Rosa",
    description: `<p><span class="fontstyle0"><em>"Para deixar este jogo, primeiro faça um ensopado,</em></span></p><p><span class="fontstyle0"><em>Com arruda rosada da poção da minha irmã</em></span><em>"</em></p><hr><p>Arruda rosa do caldeirão da bruxa<br ${STYLE_ATTR}></p>`,
  },
  "Signet Ring": {
    name: "Anel de Sinete",
    description: `<p><em>"</em><span class="fontstyle0"><em>Agora adicione isto, se você conseguir,</em></span></p><p><span class="fontstyle0"><em>O anel de sinete do caixão do Lorde das Trevas"</em></span></p><hr><p>Anel de sinete do Conde<br ${STYLE_ATTR}></p>`,
  },
  "Iron Key - Christina": {
    name: "Chave de Ferro - Christina",
    description: "<p>Uma chave de ferro para abrir algo que o Conde quer manter em segurança.</p>",
  },
  "Iron Key - Dorothy": {
    name: "Chave de Ferro - Dorothy",
    description: "<p>Uma chave de ferro para abrir algo que o Conde quer manter em segurança.</p>",
  },
  "Iron Key - Sister Geraldine": {
    name: "Chave de Ferro - Irmã Geraldine",
    description: "<p>Uma chave de ferro para abrir algo que o Conde quer manter em segurança.</p>",
  },
  "Count's Tome": {
    name: "Tomo do Conde",
    description: `<p>As seguintes magias podem ser conjuradas a partir deste tomo independente da classe. Se você não for um conjurador, escolha uma habilidade para rolar contra o <strong>NS</strong> atual. O livro precisa estar aberto para conjurar:</p><ul><li><p>Alterar Forma &gt;&gt; @UUID[Compendium.vagabond.spells.Item.KizGmuUO2gr17fSR]{Metamorfose} (Apenas em si mesmo)</p></li><li><p>Queda de Pena &gt;&gt; @UUID[Compendium.vagabond.spells.Item.IHsIFbBxkBLuFNV9]{Rajada} (Apenas efeito de Pena)</p></li><li><p>Invisibilidade &gt;&gt; @UUID[Compendium.vagabond.spells.Item.AGORAq1SsE2AbQGn]{Desvanecer}</p></li><li><p>Armadura do Mago &gt;&gt; @UUID[Compendium.vagabond.spells.Item.L43XdoqLgQ8Wl6vM]{Proteção}<br></p></li></ul><p>Uma misteriosa @UUID[Item.448nYHIVFvbz6aD5]{Chave} cai do meio das páginas…</p>`,
  },
  "Dark Cloak": {
    name: "Manto Sombrio",
    description: `<p>Role sua Habilidade de Conjuração ou escolha uma habilidade para rolar se não for conjurador. Você se move sua Movimentação normal como um teletransporte.<br><br>Passo Nebuloso &gt;&gt; @UUID[Compendium.vagabond.spells.Item.HYFlMtBHdF5W6LF6]{Piscar}</p>`,
  },
  "Mother's Icon": {
    name: "Ícone da Mãe",
    description: "<p>Um símbolo sagrado de prata de um sol esquecido. Brilha como uma tocha.</p>",
    lore: "Proteção Sagrada",
  },
  "Personal Trinket": {
    name: "Memento Pessoal",
    description: "<ul><li><p>Adiciona +1D6 PV ao Personagem (não pode ser compartilhado)</p></li><li><p>Cura PV ao Máximo</p></li><li><p>Reduz o <strong>Nível de Estresse em 1</strong></p></li></ul>",
  },
  "Sun Sword": {
    name: "Espada Solar",
    description: `<p><span class="fontstyle0">Acende quando está na presença do Conde ou quando envolta em escuridão completa.</span></p>`,
  },
  "Key": {
    name: "Chave",
    description: "<p>A chave para alguma porta do Castelo.</p>",
  },
  "Potion, Mana I": {
    name: "Poção, Mana I",
    description: `<p><span class="fontstyle0">Quem consome recupera Mana igual a um número de rolagens de d6 determinado pelo Grau da Poção, mais um modificador igual ao seu Grau (d6+1). Ao recuperar Mana com uma dessas poções, só poderá fazê-lo novamente após um Descanso.</span></p>`,
  },
  "Rope (15 feet)": {
    name: "Corda (15 pés)",
    description: "",
  },
  "Treasure": {
    name: "Tesouro",
    description: "",
  },
  "Witch Hat": {
    name: "Chapéu de Bruxa",
    description: `<p>Um chapéu de bruxa que faz você parecer "bruxesco". Outras bruxas vão inicialmente presumir que você é uma bruxa.</p>`,
  },
  "Bat": {
    name: "Morcego",
    description: `<p><span class="fontstyle0">Transforma-se em um morcego com 1 PV (uma vez por área)</span></p>`,
  },
  "Blood Power": {
    name: "Poder do Sangue",
    description: `<p><span class="fontstyle0">Cause [d4] de dano a si mesmo para ganhar Favor na próxima rolagem de Teste</span> </p>`,
  },
  "Charm": {
    name: "Encantar",
    description: "<p><strong>Encanta</strong> uma criatura que você possa ver. Role <strong>Vontade</strong>. Role novamente no turno seguinte para <strong>Comandar</strong> a criatura encantada a realizar uma ação inofensiva.</p>",
  },
  "Claws": {
    name: "Garras",
    description: "",
  },
  "Spider Walk": {
    name: "Andar de Aranha",
    description: "<p>Escale paredes e tetos como Escalada de Aranha</p>",
  },
  "Ultrasonic Scream": {
    name: "Grito Ultrassônico",
    description: "<p>Faz <strong>barulho.</strong> Não pode ferir outros Vampiros</p>",
  },
  "Vampiric Resistance": {
    name: "Resistência Vampírica",
    description: "<p>1D8 Pontos de Vida extras</p>",
  },
  "Binded ☠️": {
    name: "Amarrado ☠️",
    description: "<p>Não pode ferir diretamente uma criatura até que ela o fira primeiro</p>",
  },
  "Death Visage ☠️": {
    name: "Semblante Mortal ☠️",
    description: "<p>Pele pálida, olhos vermelhos e traços angulados fazem pessoas inocentes acreditarem que você é um monstro</p>",
  },
  "Loyal to the Master ☠️": {
    name: "Leal ao Mestre ☠️",
    description: "<p>Seus traços vampíricos são suprimidos na presença de vampiros verdadeiros (o Conde e suas Noivas)</p>",
  },
  "Shadow ☠️": {
    name: "Sombra ☠️",
    description: `<p><span class="fontstyle0">Sua <strong>Sombra</strong> (5 PV) se parece com o monstro que você pode se tornar. Participa de qualquer combate, atacando somente você. Se derrotada, reaparecerá à Meia-noite ou se mais <strong>sangue</strong> for consumido</span> </p>`,
  },
  "Sunlight ☠️": {
    name: "Luz Solar ☠️",
    description: "<p>Impedido em todas as rolagens de d20 na presença de luz solar (Ícone da Mãe e Espada Solar)</p>",
  },
  "Vulnerable to Fire ☠️": {
    name: "Vulnerável ao Fogo ☠️",
    description: "<p>Vulnerável a dano de fogo e radiante</p>",
  },
};

const ITEM_MAPPING = {
  description: "system.description",
  lore: "system.lore",
};

function buildItems() {
  const files = walk(path.join(ROOT, "packs-src", "items"));
  const names = new Set(files.map((f) => loadYml(f).name));
  for (const name of Object.keys(ITEM_TRANSLATIONS)) {
    if (!names.has(name)) throw new Error(`items: no source doc named "${name}" (translation is stale)`);
  }
  for (const name of names) {
    if (!ITEM_TRANSLATIONS[name]) console.warn(`items: "${name}" has no pt-BR translation yet`);
  }
  return {
    label: "Itens (pt-BR)",
    mapping: ITEM_MAPPING,
    entries: ITEM_TRANSLATIONS,
  };
}

// ---------------------------------------------------------------------------
// JOURNALS
// ---------------------------------------------------------------------------

function buildJournals() {
  // Castle Rooms pt-BR text lives in data/castle-rooms-pt-br.json, keyed by the
  // English page name (as it appears in packs-src). Originally sourced from a
  // pre-translated journal export (translated_already/, since removed).
  const pages = JSON.parse(fs.readFileSync(path.join(ROOT, "scripts", "build", "data", "castle-rooms-pt-br.json"), "utf8"));

  const castleRoomsSrc = loadYml(path.join(ROOT, "packs-src", "journals", "Castle_Rooms_5hxSdESonso8NMsW.yml"));
  for (const srcPage of castleRoomsSrc.pages) {
    if (!pages[srcPage.name]) throw new Error(`journals: Castle Rooms page "${srcPage.name}" missing from data/castle-rooms-pt-br.json`);
  }
  const castleRoomsName = "Salas do Castelo";

  const handoutsOldManFortune = `<img src="modules/ccc-vagabond/assets/Prophecy.webp"><p></p><p>Eu vejo uma <strong>Fera</strong>. A rota mais óbvia — a porta pela qual vocês entraram — mas honrarão o pedido do porteiro? O preço dele pode ser grande demais para sua consciência.</p><p>Eu vejo um <strong>Fantasma</strong>. A casca de um homem cujo amor o levou à ruína. Poderiam restaurar o que ele perdeu mais uma vez?</p><p>Eu vejo um <strong>Padre</strong>. A vida dele está em perigo enquanto falamos. Suas orações poderiam restaurar uma fuga há muito esquecida.</p><p>Eu vejo um Corvo cuja envergadura eclipsa a lua. Ela oferece uma fuga pelos ares em troca de ouro e prata.</p><p>Eu vejo um <strong>Encantador</strong> que escreveu uma receita para a retirada. Encontrem os ingredientes, e talvez encontrem o caminho de casa."</p><p>"Há apenas mais um caminho para a liberdade, um que já levou muitos à morte antes de vocês, mas se prevalecerem, o poder pode cessar para sempre! Vejo diante de mim três coisas que podem ajudá-los.</p><p>Eu vejo um <strong>tomo</strong> imbuído do poder do Conde, repousando sobre um trono digno de um rei.</p><p>Eu vejo um antigo <strong>símbolo</strong> de esperança. Encontrem a Mãe — o último bastião da luz.</p><p>Eu vejo uma <strong>espada</strong>, uma grande arma de vingança. Vão a um lugar de grandes alturas — onde a própria pedra pulsa com vida.</p><p>Estas são suas fortunas. Usem-nas bem, ou pereçam como o resto de nós. A <strong>Meia-noite</strong> está chegando. Ele virá atrás de vocês… Preparem-se!</p>`;

  const handoutsStartHere = `<h2><span class="fontstyle0">Ontem</span><strong data-path-to-node="1" data-index-in-node="0">…</strong></h2><img src="modules/ccc-vagabond/assets/Yesterday.webp"><p>Um convite — de um <strong>Conde</strong> de um nome que vocês nunca ouviram. De um <strong>Castelo</strong> em uma terra desconhecida</p><p>por estas bandas. E uma <strong>Maldição</strong> que o aflige, implorando pela ajuda de cada um de vocês — por</p><p>nome — em troca de uma oferta tentadora demais para ignorar.</p><p></p><p>Na manhã seguinte, uma carruagem puxada por cavalos esperava por cada um de vocês. Os cavalos escuros ficaram</p><p>em silêncio, seus olhos negros vendo tudo e nada. O cocheiro de colarinho pontudo se remexia em</p><p>seu banco, murmurando para si mesmo. Vocês entraram mesmo assim.</p><p></p><p>A carruagem partiu no instante em que a porta se fechou com um estalo.</p><hr><h2><span class="fontstyle0">Esta Noite</span> <strong data-path-to-node="2" data-index-in-node="0">…</strong></h2><img src="modules/ccc-vagabond/assets/Splash-the-Castle.webp"><p data-path-to-node="2">Através de bosques enevoados e campos cinzentos vocês viram as altas torres do em sua esguia</p><p>glória, dominando esta terra estranha. Sua carruagem se juntou a uma procissão de outras,</p><p>deixando cada um de vocês em um pátio vazio como convidados nobres chegando cedo</p><p>demais — ou tarde demais — para um baile sombrio. Seus companheiros se entreolharam enquanto as</p><p>grandes dobradiças da porta rangeram ao se abrirem. Parece que vai chover</p><p>esta noite. Vocês entraram.</p><p></p><p>Passando pelos corredores vazios, vocês encontraram o . Um cadáver pálido de um homem,</p><p>de pé, encarando cada um de vocês como um faminto que deseja migalhas caídas. Ele</p><p>murmurou algo sobre algo que não podia mais suportar sozinho…</p><p></p><p>Então ele avançou.</p><hr><h2><span class="fontstyle0">Momentos Atrás</span> <strong data-path-to-node="3" data-index-in-node="0">…</strong></h2><p data-path-to-node="3">Escuridão. Uma luta. Uma perfuração gelada em sua carne. Vocês ficaram frios e imóveis como um coelho</p><p>se rendendo às presas do lobo…</p><p></p><p>Mas agora vocês acordam. Mas algo ainda dorme dentro de vocês. Escondido sob aquele urgente</p><p>impulso de fugir do <strong>Conde</strong>. Escapar do <strong>Castelo</strong>. Purgar a <strong>Maldição</strong>.</p><p></p><p>Ou morrer tentando.</p><p data-path-to-node="3"></p>`;

  return {
    label: "Diários (pt-BR)",
    entries: {
      "Castle Rooms": { name: castleRoomsName, pages },
      "Handouts": {
        name: "Folhetos",
        pages: {
          "The Old Man ’s Fortune": { name: "A Fortuna do Velho", text: handoutsOldManFortune },
          "Start Here": { name: "Comece Aqui", text: handoutsStartHere },
        },
      },
    },
  };
}

// ---------------------------------------------------------------------------
// TABLES
// ---------------------------------------------------------------------------

const TABLE_MAPPING = {
  description: "description",
  results: {
    path: "results",
    converter: "document",
    documentType: "TableResult",
    cardinality: "many",
  },
};

const TABLE_TRANSLATIONS = {
  "Vampiric Traits": {
    name: "Traços Vampíricos",
    description: `<p>Os PJs foram acometidos por uma forma única de Vampirismo. Isso se manifesta como uma fome intrusiva no início, mas pode ser suprimida em seu estágio inicial. Ceder a tais vícios, porém, pode trazer benefícios únicos — mas a que custo?</p><hr><p>Quando os PJs veem sangue pela primeira vez, fresco ou velho, descreva como suas bocas começam a salivar. Se</p><p>um PJ decidir consumi-lo, esse PJ ganha o seguinte:</p><ul><li><p>@UUID[Compendium.ccc-vagabond.tables.RollTable.xUt7NXIHHlGB525z]{Traços Vampíricos}</p></li><li>@UUID[Compendium.ccc-vagabond.tables.RollTable.pWJuz5dFNRRimHrW]{Fraquezas Vampíricas}, ambos rolados aleatoriamente.</li><li>@UUID[Compendium.ccc-vagabond.items.Item.Vd128sVZFSxzQUGY]{Resistência Vampírica}, um extra rolado [[/r 1d8]] adicionado aos PV / PV Máximo.</li><li>Reduz o <strong>Nível de Estresse em 1.</strong></li></ul>`,
    results: {
      "Claws": {
        name: "Garras",
        description: `<p>Garras retráteis. 1d6 Cortante @UUID[Compendium.ccc-vagabond.items.Item.YgikESYZoFtJCl4d]{Garras}</p>`,
      },
      "Charm": {
        name: "Encantar",
        description: `<p><strong>Encanta</strong> uma criatura que você possa ver. Role <strong>Vontade</strong>. Role novamente no turno seguinte para <strong>Comandar</strong> a criatura encantada a realizar uma ação inofensiva. @UUID[Compendium.ccc-vagabond.items.Item.fOZocDyt2VAMWG5L]{Encantar}</p>`,
      },
      "Ultrasonic Scream": {
        name: "Grito Ultrassônico",
        description: `<p><span class="fontstyle0">Grito ultrassônico (2d6 Físico). Role Performance. Faz <strong>barulho</strong>, não pode ferir outros vampiros</span>. @UUID[Compendium.ccc-vagabond.items.Item.2B4CzhIa7kO1hitn]{Grito Ultrassônico}<br ${STYLE_ATTR}></p>`,
      },
      "Spider Walk": {
        name: "Andar de Aranha",
        description: `<p>Escale paredes e tetos como Escalada de Aranha @UUID[Compendium.ccc-vagabond.items.Item.7MyMaA5cmHhXadBX]{Andar de Aranha}</p>`,
      },
      "Bat": {
        name: "Morcego",
        description: `<p><span class="fontstyle0">Transforma-se em um morcego com 1 PV (uma vez por área)</span> @UUID[Compendium.ccc-vagabond.items.Item.5B4hGSmbwQ7H9oK2]{Morcego}<br ${STYLE_ATTR}></p>`,
      },
      "Blood Power": {
        name: "Poder do Sangue",
        description: `<p><span class="fontstyle0">Cause a si mesmo [[/r d4]] de dano para ganhar Favor no próximo Teste </span>@UUID[Compendium.ccc-vagabond.items.Item.MEBa9W00fAH2ZdJP]{Poder do Sangue}</p>`,
      },
    },
  },
  "Vampiric Weaknesses": {
    name: "Fraquezas Vampíricas",
    results: {
      "Vulnerable to Fire ☠️": {
        name: "Vulnerável ao Fogo ☠️",
        description: "<p>Vulnerável a dano de fogo e radiante</p>",
      },
      "☠️ Sunlight": {
        name: "☠️ Luz Solar",
        description: "<p>Impedido em todas as rolagens de d20 na presença de luz solar (Ícone da Mãe e Espada Solar)</p>",
      },
      "☠️ Shadow": {
        name: "☠️ Sombra",
        description: "<p>Sua <strong>Sombra</strong> (5 PV) se parece com o monstro que você pode se tornar. Participa de qualquer combate, atacando somente você. Se derrotada, reaparecerá à Meia-noite ou se mais sangue for consumido</p>",
      },
      "☠️ Binded": {
        name: "☠️ Amarrado",
        description: "<p>Não pode ferir diretamente uma criatura até que ela o fira primeiro</p>",
      },
      "☠️ Death Visage": {
        name: "☠️ Semblante Mortal",
        description: "<p>Pele pálida, olhos vermelhos e traços angulados fazem pessoas inocentes acreditarem que você é um monstro</p>",
      },
      "☠️ Loyal to the Master": {
        name: "☠️ Leal ao Mestre",
        description: "<p>Seus traços vampíricos são suprimidos na presença de vampiros verdadeiros (o Conde e suas Noivas)</p>",
      },
    },
  },
  "Escalating Encounters": {
    name: "Encontros Crescentes",
    description: `<p>Cada vez que uma nova sala é explorada, os Personagens fazem um barulho considerável, ou quando o cenário indicar, o Mestre rola [[/r 1d6]].<br><br>- Em um resultado de <strong>1 ou 2</strong>, um Encontro Crescente acontece na sala atual, ocorrendo junto com quaisquer outros eventos que estejam acontecendo na área. O Mestre rola a tabela abaixo para determinar qual Encontro Crescente ocorre.<br><br><span class="fontstyle0">Cada criatura na tabela tem um evento definido que acontece cronologicamente. Depois que cada evento tiver sido usado ou se a criatura sorteada tiver sido morta/derrotada, use o próximo resultado mais alto. O resultado detalhado de todos os Encontros Crescentes está listado no final desta aventura para referência.</span> <br ${STYLE_ATTR}></p>`,
    results: {
      "The Other Witch": { name: "A Outra Bruxa" },
      "The Count's Animated Armor": { name: "Armadura Animada do Conde" },
      "Dorothy, The Spider Queen": { name: "Dorothy, a Rainha Aranha" },
      "Sister Geraldine, Fallen Nun": { name: "Irmã Geraldine, Freira Caída" },
      "Christina, the Seductress": { name: "Christina, a Sedutora" },
      "The Count": { name: "O Conde" },
    },
  },
};

function buildTables() {
  const files = walk(path.join(ROOT, "packs-src", "tables"));
  const names = new Set(files.map((f) => loadYml(f).name));
  for (const name of Object.keys(TABLE_TRANSLATIONS)) {
    if (!names.has(name)) throw new Error(`tables: no source doc named "${name}" (translation is stale)`);
  }
  for (const name of names) {
    if (!TABLE_TRANSLATIONS[name]) console.warn(`tables: "${name}" has no pt-BR translation yet`);
  }
  return {
    label: "Tabelas (pt-BR)",
    mapping: TABLE_MAPPING,
    entries: TABLE_TRANSLATIONS,
  };
}

// ---------------------------------------------------------------------------

fs.mkdirSync(OUT_DIR, { recursive: true });

const outputs = {
  "ccc-vagabond.actors.json": buildActors(),
  "ccc-vagabond.items.json": buildItems(),
  "ccc-vagabond.journals.json": buildJournals(),
  "ccc-vagabond.tables.json": buildTables(),
};

for (const [file, data] of Object.entries(outputs)) {
  const outPath = path.join(OUT_DIR, file);
  fs.writeFileSync(outPath, JSON.stringify(data, null, 2) + "\n", "utf8");
  console.log("wrote", outPath);
}
