import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'

type View = 'home' | 'map' | 'story'

type Chapter = {
  title: string
  subtitle: string
  system: string
  text: string
  image: string
  emotion: number
  connection: number
}

type IconName =
  | 'user' | 'gamepad' | 'map' | 'users' | 'save' | 'backpack'
  | 'volume' | 'volumeOff' | 'settings' | 'heart' | 'lock'
  | 'compass' | 'fastForward' | 'book' | 'globe' | 'menu' | 'sparkle'

const chapters: Chapter[] = [
  {
    title: 'O Encontro',
    subtitle: 'Dois jogadores. Uma conexão inesperada.',
    system: 'CONEXÃO ESTABELECIDA',
    text: 'O silêncio da noite foi quebrado pelo som metálico de um alerta de mensagem. Em meio aos circuitos e cabos de fibra ótica, dois mundos estavam prestes a colidir.\n\nVocê não sabia, mas aquele “olá” mudaria toda a sua trajetória digital. A Aventura do Web Amor começa agora...',
    image: '/levels/level-1-incoming-call.png',
    emotion: 20,
    connection: 5,
  },
  {
    title: 'Primeiras Conversas',
    subtitle: 'Mensagens que atravessavam a madrugada.',
    system: 'SINAL SINCRONIZADO',
    text: 'As partidas terminaram, mas a conversa continuou. Entre memes, músicas e segredos, cada notificação fazia o coração ganhar um ponto de energia.\n\nSem perceber, vocês criaram um lugar só de vocês dentro da imensidão da rede.',
    image: '/levels/level-2-new.png',
    emotion: 30,
    connection: 15,
  },
  {
    title: 'Dificuldades Pessoais',
    subtitle: 'Nem todo chefão aparece na tela.',
    system: 'INTERFERÊNCIA DETECTADA',
    text: 'Dias difíceis chegaram para os dois lados da conexão. As respostas ficaram menores e o silêncio parecia um erro impossível de corrigir.\n\nMesmo distantes, vocês aprenderam que estar presente também pode significar respeitar o tempo do outro.',
    image: '/levels/level-3-new.png',
    emotion: 40,
    connection: 24,
  },
  {
    title: 'O Retorno Frio',
    subtitle: 'Reconectar exige coragem.',
    system: 'CORAÇÃO DANIFICADO',
    text: 'Quando os sinais voltaram, havia cautela em cada palavra. O medo de se machucar transformou carinho em respostas frias e pausas longas.\n\nMas nenhuma rachadura era maior que a vontade de tentar outra vez.',
    image: '/levels/level-4-new.png',
    emotion: 48,
    connection: 32,
  },
  {
    title: 'O Perdão',
    subtitle: 'Uma nova chance foi desbloqueada.',
    system: 'ARQUIVOS RESTAURADOS',
    text: 'Vocês deixaram o orgulho de lado e falaram com honestidade. Pedir desculpas não apagou o passado, mas abriu espaço para construir algo mais forte.\n\nO coração recuperou energia. A conexão voltou a brilhar.',
    image: '/levels/level-5-new.png',
    emotion: 58,
    connection: 45,
  },
  {
    title: 'O Primeiro Encontro',
    subtitle: 'Da tela para o mundo real.',
    system: 'MODO COOPERATIVO ATIVO',
    text: 'Depois de tantos planos, finalmente não havia uma tela entre vocês. O nervosismo desapareceu no primeiro sorriso e o tempo pareceu acelerar.\n\nDuas mãos se encontraram. A aventura ganhou um mundo inteiro para explorar.',
    image: '/levels/level-6-new.png',
    emotion: 68,
    connection: 58,
  },
  {
    title: 'A Primeira Viagem',
    subtitle: 'O destino importava menos que a companhia.',
    system: 'ROTA COMPARTILHADA',
    text: 'A primeira viagem juntos foi o teste definitivo. Entre mapas de papel e estradas desconhecidas, descobriram que não importava o destino, desde que estivessem no mesmo carro, voando em direção ao futuro.',
    image: '/levels/level-8-new.png',
    emotion: 76,
    connection: 69,
  },
  {
    title: 'Construindo Planos',
    subtitle: 'O futuro começou a ser desenhado no plural.',
    system: 'STORY LOG',
    text: 'Sentados no sofá, entre xícaras de café e a luz quente do entardecer, eles começaram a desenhar o que viria a seguir. Não eram apenas pixels em uma tela, eram as fundações de algo real.\n\n“Cada linha deste plano é um passo mais perto do nosso ‘nós’ offline...”',
    image: '/levels/level-9-new.png',
    emotion: 84,
    connection: 80,
  },
  {
    title: 'A União Eterna',
    subtitle: 'A promessa de uma vida inteira.',
    system: 'SYSTEM LOG',
    text: 'Sob o brilho das estrelas e o testemunho da lua, o herói ajoelhou-se. Não era apenas um item raro, mas a promessa de uma vida inteira. O “Sim” ecoou como a música final de uma grande jornada.',
    image: '/levels/level-10-new.png',
    emotion: 92,
    connection: 91,
  },
  {
    title: 'O Final e o Começo',
    subtitle: 'Toda grande história abre espaço para a próxima.',
    system: 'EPÍLOGO',
    text: 'Diante da vastidão do tempo e da imensidão do universo, é um imenso prazer para mim dividir um planeta e uma época com você.',
    image: '',
    emotion: 100,
    connection: 100,
  },
]

const iconPaths: Record<IconName, React.ReactNode> = {
  user: <><circle cx="12" cy="8" r="3" /><path d="M5 20c.5-4 2.8-6 7-6s6.5 2 7 6" /></>,
  gamepad: <><path d="M6 7h12l3 9-3 2-3-3H9l-3 3-3-2 3-9Z" /><path d="M8 10v4M6 12h4M16 11h.01M18 13h.01" /></>,
  map: <><path d="m3 6 5-2 8 2 5-2v14l-5 2-8-2-5 2V6Z" /><path d="M8 4v14M16 6v14" /></>,
  users: <><circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2.5" /><path d="M3 20c.5-4 2.5-6 6-6s5.5 2 6 6M15 15c3 0 5 1.5 6 4" /></>,
  save: <><path d="M5 3h12l3 3v15H4V3h1Z" /><path d="M8 3v6h8V3M8 21v-7h8v7" /></>,
  backpack: <><path d="M8 7V5c0-2 1.5-3 4-3s4 1 4 3v2M6 7h12l2 4v10H4V11l2-4Z" /><path d="M8 14h8M8 17h8" /></>,
  volume: <><path d="M4 10v4h4l5 4V6l-5 4H4Z" /><path d="M16 9c1.5 1.5 1.5 4.5 0 6M19 6c3 3 3 9 0 12" /></>,
  volumeOff: <><path d="M4 10v4h4l5 4V6l-5 4H4Z" /><path d="m17 10 5 5M22 10l-5 5" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" /></>,
  heart: <path d="M12 21S3 16 3 9c0-5 6-6 9-2 3-4 9-3 9 2 0 7-9 12-9 12Z" />,
  lock: <><rect x="5" y="10" width="14" height="11" /><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" /></>,
  compass: <><circle cx="12" cy="12" r="9" /><path d="m15 9-2 5-5 2 2-5 5-2Z" /></>,
  fastForward: <><path d="m4 6 7 6-7 6V6ZM12 6l7 6-7 6V6Z" /></>,
  book: <><path d="M3 5c4-1 7 0 9 2v14c-2-2-5-3-9-2V5ZM21 5c-4-1-7 0-9 2v14c2-2 5-3 9-2V5Z" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  sparkle: <path d="m12 2 1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2ZM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />,
}

function Icon({ name, filled = false }: { name: IconName; filled?: boolean }) {
  return (
    <svg className={`ui-icon${filled ? ' filled' : ''}`} viewBox="0 0 24 24" aria-hidden="true">
      {iconPaths[name]}
    </svg>
  )
}

function App() {
  const [view, setView] = useState<View>('home')
  const [chapter, setChapter] = useState(0)
  const [sound, setSound] = useState(true)
  const [rewarding, setRewarding] = useState(false)
  const [epilogueAnswer, setEpilogueAnswer] = useState<string | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [completed, setCompleted] = useState<number[]>(() => {
    const saved = localStorage.getItem('web-amor-progress')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('web-amor-progress', JSON.stringify(completed))
  }, [completed])

  useEffect(() => {
    const audio = new Audio('/peaceful-days.mp3')
    audio.loop = true
    audio.preload = 'auto'
    audio.volume = 0.18
    audioRef.current = audio
    void audio.play().catch(() => undefined)
    return () => audio.pause()
  }, [])

  useEffect(() => {
    if (!audioRef.current) return
    audioRef.current.muted = !sound
    if (sound) void audioRef.current.play().catch(() => undefined)
  }, [sound])

  const unlocked = Math.min(9, completed.length)
  const progress = useMemo(() => Math.max(10, completed.length * 10), [completed])
  const current = chapters[chapter]

  const startMusic = () => {
    if (sound && audioRef.current?.paused) void audioRef.current.play().catch(() => undefined)
  }

  const toggleSound = () => {
    setSound((value) => !value)
    startMusic()
  }

  const playClick = () => {
    startMusic()
    if (!sound) return
    const context = new AudioContext()
    const oscillator = context.createOscillator()
    const gain = context.createGain()
    oscillator.type = 'square'
    oscillator.frequency.value = 360
    gain.gain.setValueAtTime(0.025, context.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.06)
    oscillator.connect(gain).connect(context.destination)
    oscillator.start()
    oscillator.stop(context.currentTime + 0.06)
  }

  const navigate = (nextView: View, nextChapter?: number) => {
    playClick()
    if (typeof nextChapter === 'number') setChapter(nextChapter)
    setView(nextView)
  }

  const finishChapter = () => {
    if (rewarding) return
    playClick()
    setRewarding(true)
    setCompleted((items) => items.includes(chapter) ? items : [...items, chapter].sort((a, b) => a - b))
    window.setTimeout(() => {
      setRewarding(false)
      if (chapter === chapters.length - 1) setView('map')
      else setChapter((value) => value + 1)
    }, 800)
  }

  const finishEpilogue = (answer: string) => {
    playClick()
    setEpilogueAnswer(answer)
    setCompleted((items) => items.includes(9) ? items : [...items, 9].sort((a, b) => a - b))
  }

  if (view === 'home') {
    return (
      <main className="home-screen">
        <div className="scanlines" />
        <button className="sound-button" onClick={toggleSound} aria-label={sound ? 'Mutar música' : 'Ativar música'}>
          <Icon name={sound ? 'volume' : 'volumeOff'} />
        </button>
        <section className="title-panel">
          <span className="corner top-left" /><span className="corner top-right" />
          <span className="corner bottom-left" /><span className="corner bottom-right" />
          <h1>AVENTURA DO<br /><strong>WEB AMOR</strong></h1>
          <p className="title-subtitle"><Icon name="heart" filled /> A DIGITAL ROMANCE ODYSSEY <Icon name="heart" filled /></p>
        </section>
        <div className="avatars" aria-label="Os dois protagonistas">
          <div className="avatar avatar-boy"><img src="/hero-brown.png" alt="Herói de cabelo castanho usando armadura azul" /></div>
          <div className="avatar avatar-girl"><img src="/hero-girl-brown.png" alt="Heroína de cabelo castanho usando headset" /></div>
        </div>
        <button className="pixel-button primary large start-button" onClick={() => navigate(completed.length ? 'map' : 'story', completed.length ? undefined : 0)}>
          <span>{completed.length ? 'CONTINUAR' : 'INICIAR'}</span>
        </button>
        <div className="home-actions">
          <button className="pixel-button dark" onClick={toggleSound}><Icon name="settings" /><span>CONFIGURAÇÕES</span></button>
          <button className="pixel-button dark" onClick={() => navigate('map')}><Icon name="save" /><span>CARREGAR JOGO</span></button>
        </div>
        <p className="version">VER. 1.9.94-BETA<br />PRODUTO DO AMOR DIGITAL</p>
        <div className="palette" aria-hidden="true"><i /><i /><i /><i /></div>
      </main>
    )
  }

  return (
    <main className="game-shell">
      <header className="topbar">
        <button className="brand" onClick={() => navigate('home')}>AVENTURA DO WEB AMOR</button>
        <div className="topbar-actions">
          <button onClick={toggleSound} aria-label={sound ? 'Mutar música' : 'Ativar música'}><Icon name={sound ? 'volume' : 'volumeOff'} /></button>
          <button aria-label="Configurações"><Icon name="settings" /></button>
        </div>
      </header>

      <aside className="sidebar">
        <div className="player-card">
          <div className="mini-avatar"><Icon name="user" filled /></div>
          <p>HERO<br /><span>LVL {String(chapter + 1).padStart(2, '0')}</span></p>
        </div>
        <nav>
          <button className={view === 'story' ? 'active' : ''} onClick={() => navigate('story', Math.min(chapter, unlocked))}><Icon name="gamepad" /> QUESTS</button>
          <button className={view === 'map' ? 'active' : ''} onClick={() => navigate('map')}><Icon name="map" /> MAP</button>
          <button><Icon name="users" /> PARTY</button>
          <button><Icon name="save" /> SAVE</button>
        </nav>
        <button className="inventory" onClick={() => navigate('map')}>INVENTORY</button>
      </aside>

      {view === 'map' ? (
        <section className="map-view">
          <h1>LEVEL MAP</h1>
          <div className="map-art">
            <img src="/map-world-clean.png" alt="Mapa pixel art com oceano, florestas e montanhas" />
            <div className="map-overlay">
              {chapters.map((item, index) => {
                const available = index <= unlocked
                return (
                  <button
                    key={item.title}
                    className={`${available ? 'available' : 'locked'} ${completed.includes(index) ? 'done' : ''}`}
                    onClick={() => available && navigate('story', index)}
                    aria-label={`Nível ${index + 1}: ${item.title}`}
                  >
                    {completed.includes(index) ? <Icon name="heart" filled /> : available ? index + 1 : <Icon name="lock" />}
                  </button>
                )
              })}
            </div>
          </div>
          <div className="stats-panel">
            <p>HP <strong>999/999</strong></p><div><i style={{ width: '100%' }} /></div>
            <p>EXP <strong>{completed.length * 100}</strong></p><div><i className="exp" style={{ width: `${progress}%` }} /></div>
          </div>
          <button className="round-action" onClick={() => navigate('story', unlocked)} aria-label="Explorar nível disponível"><Icon name="compass" filled /></button>
        </section>
      ) : (
        <section className="story-view" key={chapter}>
          {chapter === 9 ? (
            <div className="epilogue">
              <div className="epilogue-level">LEVEL 10: O FINAL E O COMEÇO</div>
              <section className={`epilogue-window${epilogueAnswer ? ' answered' : ''}`}>
                {epilogueAnswer ? (
                  <>
                    <Icon name="heart" filled />
                    <h2>JOGADOR DOIS CONECTADO</h2>
                    <p>Nossa próxima aventura já começou.</p>
                    <button className="pixel-button primary" onClick={() => navigate('map')}>VOLTAR AO MAPA</button>
                  </>
                ) : (
                  <>
                    <blockquote>“{current.text}”</blockquote>
                    <p>Quer continuar escrevendo nossas próximas aventuras?<i className="cursor-block" /></p>
                    <div className="epilogue-actions">
                      <button onClick={() => finishEpilogue('sim')}><Icon name="heart" filled />SIM</button>
                      <button onClick={() => finishEpilogue('com certeza')}><Icon name="sparkle" />COM CERTEZA</button>
                    </div>
                  </>
                )}
              </section>
            </div>
          ) : (
            <div className="story-layout">
              <figure className="story-art">
                <img src={current.image} alt={`Ilustração pixel art: ${current.title}`} />
                <figcaption>LEVEL {chapter + 1}: {current.title}</figcaption>
              </figure>
              <div className="dialogue-stack">
                <article className="dialogue">
                  <div>
                    <strong>{current.system}:</strong>
                    {current.text.split('\n\n').map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  </div>
                  <div className="dialogue-action">
                    <i className="cursor-block" />
                    <button className="pixel-button primary" onClick={finishChapter} disabled={rewarding}>
                      {rewarding ? 'PONTOS +' : 'PRÓXIMO'}
                      <Icon name="fastForward" />
                    </button>
                  </div>
                </article>
                <div className={`status-cards${rewarding ? ' rewarding' : ''}`}>
                  <div className="status-card emotion">
                    <i />
                    <span><b>EMOÇÃO</b><small>+{current.emotion}</small><em><u style={{ width: `${current.emotion}%` }} /></em></span>
                  </div>
                  <div className="status-card connection">
                    <i />
                    <span><b>CONEXÃO</b><small>+{current.connection}</small><em><u style={{ width: `${current.connection}%` }} /></em></span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      <nav className="mobile-nav">
        <button onClick={() => navigate('story', Math.min(chapter, unlocked))}><Icon name="book" />JOURNAL</button>
        <button className={view === 'map' ? 'active' : ''} onClick={() => navigate('map')}><Icon name="globe" />WORLD</button>
        <button><Icon name="backpack" />ITEMS</button>
        <button><Icon name="menu" />MENU</button>
      </nav>
    </main>
  )
}

export default App
