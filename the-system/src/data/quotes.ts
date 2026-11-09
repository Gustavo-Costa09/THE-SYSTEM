// A large pool of motivational quotes shown on CommandHall, rerolled on every
// app open. Mix of in-world "System" voice (no author) and real-world
// discipline / stoic lines (attributed). Sentence case, on-brand.

export interface Quote {
  text: string;
  author?: string;
}

export const QUOTES: Quote[] = [
  // ── System / Solo-Leveling lore voice ──────────────────────────────────
  { text: 'Os fracos desprezam a disciplina. Os fortes se tornam ela.' },
{ text: 'Você foi escolhido porque algo em você se recusa a permanecer pequeno.' },
{ text: 'Cada posto que você teme já foi escalado por alguém que sentia exatamente o que você sente agora.' },
{ text: 'O Sistema não recompensa os quase disciplinados.' },
{ text: 'Levante-se. A versão de você que desiste não tem direito de existir hoje.' },
{ text: 'Sua sequência é a sua espada. Não a deponha.' },
{ text: 'A forja nunca se fecha. Você também não.' },
{ text: 'O poder não se concede. Ele se ganha, nível após nível.' },
{ text: 'Um monarca é apenas um sobrevivente que jamais se ajoelhou.' },
{ text: 'A masmorra é a sua própria mente. Limpe-a todos os dias.' },
{ text: 'A fraqueza é uma dívida. Quite-a, uma provação por vez.' },
{ text: 'Você não se eleva à altura da ocasião. Você desce ao nível do seu treino.' },
{ text: 'O Sistema observa. Assim também observa quem você pode vir a ser.' },
{ text: 'Hoje é um portão. Atravesse-o ou espere mais um dia no posto E.' },
{ text: 'Os níveis são conquistados nas horas em que ninguém aplaude.' },
{ text: 'A sombra da qual você foge é a força que você ainda não reivindicou.' },
{ text: 'A ascensão é apenas a disciplina repetida além do ponto de conforto.' },
{ text: 'Cada provação ignorada é XP entregue ao seu eu mais fraco.' },
{ text: 'Os maiores guerreiros foram os mais constantes, não os mais talentosos.' },
{ text: 'Torne-se alguém que o seu antigo eu teria temido.' },
{ text: 'Não existe chefe mais difícil do que o impulso de parar.' },
{ text: 'A mana se dissipa. A disciplina cresce como juros compostos.' },
{ text: 'O seu eu futuro é um posto mais alto à espera de hoje.' },
{ text: 'O Sistema põe a sua determinação à prova. Atenda ao chamado.' },
{ text: 'Ninguém virá elevar o seu nível. Ótimo. Esse poder é seu.' },
{ text: 'Mantenha a linha hoje e o amanhã se curva.' },
{ text: '180 dias. É tudo o que basta para se tornar irreconhecível.' },
{ text: 'O pacto é simples: apareça, ou permaneça fraco.' },
{ text: 'Vença a guerra silenciosa e as barulhentas se rendem.' },
{ text: 'Eleve o posto dos seus hábitos e o título virá a seguir.' },

// ── Real-world discipline / grit ───────────────────────────────────────
{ text: 'Disciplina é igual a liberdade.', author: 'Jocko Willink' },
{ text: 'Você corre o risco de viver uma vida tão confortável que jamais perceberá o seu verdadeiro potencial.', author: 'David Goggins' },
{ text: 'A motivação é bobagem. Ela vem e vai. É a disciplina que leva você até lá.', author: 'David Goggins' },
{ text: 'Quando você acha que terminou, está apenas em 40 por cento.', author: 'David Goggins' },
{ text: 'O único caminho para fora é através.', author: 'Robert Frost' },
{ text: 'Somos aquilo que fazemos repetidamente. A excelência, portanto, não é um ato, mas um hábito.', author: 'Will Durant' },
{ text: 'Sofra a dor da disciplina ou sofra a dor do arrependimento.', author: 'Jim Rohn' },
{ text: 'Faça hoje algo pelo qual o seu eu futuro lhe agradecerá.', author: 'Sean Patrick Flanery' },
{ text: 'Não é que tenhamos pouco tempo de vida, mas que desperdiçamos muito dele.', author: 'Sêneca' },
{ text: 'Você tem poder sobre a sua mente, não sobre os eventos externos. Perceba isso e encontrará força.', author: 'Marco Aurélio' },
{ text: 'Não perca mais tempo discutindo como deve ser um homem bom. Seja um.', author: 'Marco Aurélio' },
{ text: 'O obstáculo à ação impulsiona a ação. O que se interpõe no caminho torna-se o caminho.', author: 'Marco Aurélio' },
{ text: 'Quem tem um porquê para viver suporta quase qualquer como.', author: 'Friedrich Nietzsche' },
{ text: 'Aquilo que não nos mata nos torna mais fortes.', author: 'Friedrich Nietzsche' },
{ text: 'O guerreiro bem-sucedido é o homem comum, com um foco semelhante ao de um laser.', author: 'Bruce Lee' },
{ text: 'Não peça uma vida fácil; peça forças para suportar uma difícil.', author: 'Bruce Lee' },
{ text: 'Não temo o homem que praticou 10.000 chutes uma vez, mas o homem que praticou um chute 10.000 vezes.', author: 'Bruce Lee' },
{ text: 'A dor que você sente hoje será a força que você sentirá amanhã.', author: 'Arnold Schwarzenegger' },
{ text: 'A força não vem de vencer. Suas lutas desenvolvem as suas forças.', author: 'Arnold Schwarzenegger' },
{ text: 'Escolhas difíceis, vida fácil. Escolhas fáceis, vida difícil.', author: 'Jerzy Gregorek' },
{ text: 'Disciplina é escolher entre o que você quer agora e o que você mais quer.', author: 'Abraham Lincoln' },
{ text: 'Daqui a um ano, você pode desejar ter começado hoje.', author: 'Karen Lamb' },
{ text: 'O homem que move uma montanha começa carregando pequenas pedras.', author: 'Confúcio' },
{ text: 'Não importa o quão devagar você vá, desde que não pare.', author: 'Confúcio' },
{ text: 'Caia sete vezes, levante-se oito.', author: 'Provérbio japonês' },
{ text: 'O melhor momento para plantar uma árvore foi há vinte anos. O segundo melhor momento é agora.', author: 'Provérbio chinês' },
{ text: 'Os campeões continuam jogando até acertar.', author: 'Billie Jean King' },
{ text: 'A disciplina é a ponte entre metas e realizações.', author: 'Jim Rohn' },
{ text: 'Ou você comanda o dia, ou o dia comanda você.', author: 'Jim Rohn' },
{ text: 'A mente é tudo. O que você pensa, você se torna.', author: 'Buda' },
{ text: 'Saber não basta; é preciso aplicar. Querer não basta; é preciso fazer.', author: 'Goethe' },
{ text: 'O que mais tememos fazer geralmente é o que mais precisamos fazer.', author: 'Tim Ferriss' },
{ text: 'O conforto é o inimigo do progresso.', author: 'P. T. Barnum' },
{ text: 'Se é importante para você, você encontrará um jeito. Se não, encontrará uma desculpa.', author: 'Ryan Blair' },
{ text: 'Energia e persistência conquistam todas as coisas.', author: 'Benjamin Franklin' },
{ text: 'Perca uma hora pela manhã e você passará o dia inteiro procurando por ela.', author: 'Richard Whately' },
{ text: 'A ação é a chave fundamental de todo sucesso.', author: 'Pablo Picasso' },
{ text: 'Quer você pense que consegue, quer pense que não consegue, você está certo.', author: 'Henry Ford' },
{ text: 'Coragem não é ter forças para continuar; é continuar quando não se tem forças.', author: 'Theodore Roosevelt' },
{ text: 'Nada neste mundo pode substituir a persistência.', author: 'Calvin Coolidge' },
{ text: 'Sempre parece impossível, até que seja feito.', author: 'Nelson Mandela' },
{ text: 'A única pessoa que você está destinado a ser é aquela que você decide ser.', author: 'Ralph Waldo Emerson' },
{ text: 'Não deseje que fosse mais fácil. Deseje ser melhor.', author: 'Jim Rohn' },
{ text: 'O corpo alcança o que a mente acredita.', author: 'Napoleon Hill' },
{ text: 'O sucesso é a soma de pequenos esforços repetidos dia após dia.', author: 'Robert Collier' },
{ text: 'Das dificuldades nascem os milagres.', author: 'Jean de La Bruyère' },
{ text: 'Quanto mais você se esforça por algo, maior é a satisfação ao conquistá-lo.' },
{ text: 'Pequenas disciplinas repetidas com constância levam a grandes conquistas.', author: 'John Maxwell' },
{ text: 'O seu único limite é a quantidade de dúvida que você se dispõe a alimentar.' },
{ text: 'Desculpas são os pregos usados para construir uma casa de fracasso.', author: 'Don Wilder' },
{ text: 'Acorde com determinação. Deite-se com satisfação.' },
{ text: 'A caverna em que você teme entrar guarda o tesouro que você procura.', author: 'Joseph Campbell' },
{ text: 'Você deve fazer aquilo que acha que não consegue fazer.', author: 'Eleanor Roosevelt' },
{ text: 'Devagar é suave, e suave é rápido.', author: 'Navy SEALs' },
{ text: 'Treine duro, vença fácil.' },
{ text: 'Suor agora, brilho depois.' },
{ text: 'Seja mais forte que a sua mais forte desculpa.' },
{ text: 'A constância é o que transforma o mediano em excelência.' },
{ text: 'Vença a manhã, vença o dia.', author: 'Tim Ferriss' },
{ text: 'O padrão que você deixa passar é o padrão que você aceita.', author: 'David Hurley' },
{ text: 'A dor é temporária. Desistir dura para sempre.', author: 'Lance Armstrong' },
{ text: 'Você não chegou tão longe para chegar só até aqui.' },
{ text: 'Faça de cada dia a sua obra-prima.', author: 'John Wooden' },
{ text: 'O segredo para ir adiante é começar.', author: 'Mark Twain' },
{ text: 'A grandeza não nasce. Ela é forjada no trabalho que ninguém vê.' },
{ text: 'Mais uma repetição. Mais uma página. Mais um dia. É assim que as lendas são construídas.' },
{ text: 'Tempos difíceis não duram, mas pessoas fortes, sim.', author: 'Robert Schuller' },
{ text: 'As adversidades frequentemente preparam pessoas comuns para um destino extraordinário.', author: 'C. S. Lewis' },
{ text: 'Faça as coisas difíceis enquanto são fáceis, e as grandes enquanto são pequenas.', author: 'Lao Tsé' },
];

let lastIndex = -1;

/** Random quote, avoiding an immediate repeat of the previous pick. */
export function getRandomQuote(): Quote {
  if (QUOTES.length === 1) return QUOTES[0];
  let i = Math.floor(Math.random() * QUOTES.length);
  if (i === lastIndex) i = (i + 1) % QUOTES.length;
  lastIndex = i;
  return QUOTES[i];
}
