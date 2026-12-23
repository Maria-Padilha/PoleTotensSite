import {
  HelpCircle,
  ThumbsUp,
  Type,
  Search,
  Gift,
  Layers,
  Mic,
  Timer,
  Crosshair,
  Apple,
  Trophy,
  Users,
  Palette,
  BarChart3,
  Lock,
  Monitor,
  Sparkles,
  Wand2,
  Zap,
} from '@lucide/vue'

export const games = [
  {
    slug: 'quiz',
    name: 'Quiz',
    icon: HelpCircle,
    tagline: 'Perguntas com a cara do evento',
    text: 'Perguntas e respostas personalizadas, com cronômetro e mais pontos para quem responde mais rápido.',
  },
  {
    slug: 'verdadeiro-ou-falso',
    name: 'Verdadeiro ou Falso',
    icon: ThumbsUp,
    tagline: 'Rápido, simples, viciante',
    text: 'Afirmações sobre a sua marca, o produto ou o evento. O convidado decide em segundos.',
  },
  {
    slug: 'forca',
    name: 'Jogo da Forca',
    icon: Type,
    tagline: 'Um clássico que todo mundo conhece',
    text: 'Adivinhe a palavra antes de acabarem as chances, com dicas e imagens que você escolhe.',
  },
  {
    slug: 'caca-palavras',
    name: 'Caça-Palavras',
    icon: Search,
    tagline: 'Palavras da sua marca escondidas',
    text: 'Esconda o nome do patrocinador, valores ou termos do evento num tabuleiro de letras. Com cronômetro.',
  },
  {
    slug: 'roleta-de-brindes',
    name: 'Roleta',
    icon: Gift,
    tagline: 'Prêmios, desafios e decisões',
    text: 'Roleta giratória com prêmios e chances configuráveis. Ótima para brindes e para atrair gente ao estande.',
  },
  {
    slug: 'jogo-da-memoria',
    name: 'Jogo da Memória',
    icon: Layers,
    tagline: 'Cartas com as suas imagens',
    text: 'Encontre os pares em cartas com a logo, o produto ou as fotos do evento.',
  },
  {
    slug: 'karaoke',
    name: 'Karaokê',
    icon: Mic,
    tagline: 'Letra palavra por palavra',
    text: 'Letra sincronizada, nota pela voz e pelo ritmo, ranking por apresentação e replay de quem cantou.',
  },
  {
    slug: 'acerte-o-tempo',
    name: 'Acerte o Tempo',
    icon: Timer,
    tagline: 'Pare o cronômetro no instante certo',
    text: 'Um tempo é sorteado e o cronômetro roda, até sumir da tela. Quem parar mais perto do alvo sobe no ranking, e cravar na mosca vira festa.',
  },
  {
    slug: 'pare-no-alvo',
    name: 'Pare no Alvo',
    icon: Crosshair,
    tagline: 'Reflexo, mira e muita tensão',
    text: 'Uma barra vai e volta: toque para parar dentro da zona. A cada acerto a zona encolhe e a barra acelera. Rápido, viciante e fácil de entender.',
  },
  {
    slug: 'corta-frutas',
    name: 'Corta Frutas',
    icon: Apple,
    tagline: 'Deslize o dedo e fatie tudo',
    text: 'Frutas voam pela tela e você corta com o dedo, no estilo Fruit Ninja. Combos valem pontos extras, mas cuidado com as bombas! Quem fizer mais pontos sobe no ranking.',
  },
]

export const pillars = [
  {
    icon: Monitor,
    title: 'Totem pronto para o evento',
    text: 'Abre no navegador em modo quiosque, com senha, vários jogos no mesmo totem e modo atração quando ninguém está jogando.',
  },
  {
    icon: Palette,
    title: 'Tudo com a sua marca',
    text: 'Logo, cores, imagem de fundo, textos e sons. Cada jogo é personalizado para o evento, sem parecer de prateleira.',
  },
  {
    icon: BarChart3,
    title: 'Dados de verdade no final',
    text: 'Ranking em tempo real, lista de leads para baixar e um recap animado do evento para compartilhar.',
  },
]

export const features = [
  { icon: Trophy, title: 'Ranking ao vivo', text: 'Disputa na tela do totem, por jogo e geral, com brindes para o top 3 do ranking geral.' },
  { icon: Users, title: 'Captação de leads', text: 'Nome, telefone, e-mail e Instagram antes de jogar. Lista pronta para baixar.' },
  { icon: Sparkles, title: 'Recap do evento', text: 'Uma retrospectiva animada com números, ranking e destaques.' },
  { icon: Monitor, title: 'Modo atração', text: 'Com o totem parado, a tela chama atenção com o ranking e os destaques.' },
  { icon: Lock, title: 'Acesso protegido', text: 'Senha no totem e por evento, para ninguém mexer onde não deve.' },
  { icon: Wand2, title: 'Preview e aprovação', text: 'Você vê e aprova o jogo antes de ir para o totem.' },
]

// Pódio do ranking geral: a ordem na tela é 2º, 1º, 3º (o 1º no meio e mais alto).
export const podium = [
  { place: 2, label: '2º lugar', height: 'h-28', tone: 'from-slate-200 to-slate-400', ring: 'ring-slate-300/60' },
  { place: 1, label: '1º lugar', height: 'h-40', tone: 'from-amber-200 to-amber-400', ring: 'ring-amber-300/70' },
  { place: 3, label: '3º lugar', height: 'h-20', tone: 'from-orange-300 to-orange-500', ring: 'ring-orange-300/60' },
]

export const steps = [
  {
    title: 'Conversamos sobre o seu evento',
    text: 'Você conta o tipo de evento, o público e o objetivo. A gente sugere os jogos e o formato do totem.',
  },
  {
    title: 'Personalizamos os jogos',
    text: 'Perguntas, palavras, prêmios, músicas, cores e logo. Você recebe um link de preview para aprovar.',
  },
  {
    title: 'O totem entra em ação',
    text: 'Os convidados jogam, entram no ranking e deixam seus dados. Tudo é registrado em tempo real.',
  },
  {
    title: 'Você recebe os resultados',
    text: 'Lista de leads, ranking final e o recap do evento, prontos para usar e compartilhar.',
  },
]

export const quickChips = [
  { icon: Zap, label: 'Ranking em tempo real' },
  { icon: Users, label: 'Captação de leads' },
]

// Fotos e vídeos da galeria, em `public/landing/` (vídeos em MP4 comprimido + imagem de capa).
// Os originais pesados ficam em `src/assets/img/` (fora do Git). Pra acrescentar mais um item,
// comprima o vídeo pra MP4 (720p) e use o caminho em `src`; `poster` é a imagem de capa.
export const media = [
  {
    type: 'video',
    title: 'Direto do evento',
    caption: 'Convidados descobrindo o totem interativo',
    src: '/landing/evento-real.mp4',
    poster: '/landing/evento-real.jpg',
  },
  { type: 'photo', title: 'O totem no evento', caption: 'Pronto para receber os convidados', src: '/landing/totem.jpg' },
  {
    type: 'video',
    title: 'Corta Frutas',
    caption: 'Fatiando frutas com o dedo na tela',
    src: '/landing/corta-frutas.mp4',
    poster: '/landing/corta-frutas.jpg',
  },
  {
    type: 'video',
    title: 'Karaokê',
    caption: 'Cantando juntos com a letra na tela',
    src: '/landing/karaoke.mp4',
    poster: '/landing/karaoke.jpg',
  },
  { type: 'photo', title: 'Equipe Pole Eventos', caption: 'A gente cuida de tudo no seu evento', src: '/landing/donos.jpg' },
  {
    type: 'video',
    title: 'Acerte o Tempo',
    caption: 'Pare o cronômetro no instante certo',
    src: '/landing/acerte-o-tempo.mp4',
    poster: '/landing/acerte-o-tempo.jpg',
  },
  {
    type: 'video',
    title: 'Pare no Alvo',
    caption: 'Reflexo e mira valendo ranking',
    src: '/landing/pare-no-alvo.mp4',
    poster: '/landing/pare-no-alvo.jpg',
  },
]

export const eventTypes = [
  'Evento corporativo',
  'Feira / congresso',
  'Ativação de marca',
  'Confraternização',
  'Casamento / festa',
  'Evento escolar',
  'Outro',
]

// WhatsApp Business que recebe os pedidos de orçamento.
export const WHATSAPP_NUMBER = '5565984391860'
export const WHATSAPP_LABEL = '(65) 98439-1860'

export function whatsappLink(text = '') {
  return `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ''}`
}

// Planos por duração do evento: jogos grátis iguais às horas contratadas.
// 2h = 2 jogos grátis, 3h = 3, 4h = 4.
export const plans = [
  { hours: 2, tagline: 'Para eventos curtos', freeGames: 2, popular: false },
  { hours: 3, tagline: 'O mais escolhido', freeGames: 3, popular: true },
  { hours: 4, tagline: 'Para eventos longos', freeGames: 4, popular: false },
]

export const planIncludes = [
  'Jogos personalizados com a sua marca',
  'Ranking em tempo real no totem',
  'Brindes para o top 3 do ranking geral',
  'Captação de leads com lista para baixar',
  'Recap animado do evento',
]

export function planLabel(hours) {
  const plan = plans.find((p) => p.hours === Number(hours))
  if (!plan) return ''
  return `${plan.hours} horas (${plan.freeGames} ${plan.freeGames === 1 ? 'jogo grátis' : 'jogos grátis'})`
}
