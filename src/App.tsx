import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Sword, Moon, ChevronDown, Wand2, Shield, Flame, X } from 'lucide-react';

const LORE_TEXT = `100년 만에 깨어난 전설의 성유물, 'X스칼리버'.
그것은 화려한 명검이 아닌, 당신의 몸에 깃든 절대적인 힘(마나와 생명력의 결정체)이었습니다.

당신이 맺는 하룻밤의 관계는 단순한 쾌락이 아닙니다.
당신의 체액 한 방울이 병약한 마법사를 대마법사로 만들고, 평범한 전사를 투신으로 만듭니다.

세상의 모든 권력을 쥔 귀족 가문의 영애들이 당신을 차지하기 위해 순결 파업을 선언하고, 물리적인 전쟁 대신 유혹과 정치적 암투를 시작했습니다. 당신의 선택 하나에 세계의 권력 지형이 요동칩니다.`;

interface Character {
  id: string;
  name: string;
  age: string;
  role: string;
  quote: string;
}

interface Faction {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  characters: Character[];
}

const FACTIONS: Faction[] = [
  {
    id: 'astraia',
    name: '가문 아스트라이아',
    description: '세상의 마력을 지배하려 드는, 가장 오만하고도 아름다운 마법 명문가.',
    icon: Wand2,
    color: 'text-purple-400',
    characters: [
      {
        id: 'K',
        name: '카밀라 폰 아스트라이아',
        age: '38세',
        role: '냉철한 가문 대표',
        quote: '마나는 거짓말을 하지 않습니다. 이 절대적인 힘으로 가문의 영광을 재건할 것입니다.',
      },
      {
        id: 'A',
        name: '릴리안 아스트라이아',
        age: '20세',
        role: '순진한 천재 마법소녀',
        quote: '우와, 믿을 수 없어! 숨결 한 번에 제 마력이 세 배나 증폭됐어요! 더... 더 연구하게 해주세요!',
      },
      {
        id: 'J',
        name: '에스텔 아스트라이아',
        age: '27세',
        role: '교활한 마법 기사',
        quote: '물러서지 마라. 이 방벽 뒤에는 나의 왕이 계신다. 털끝 하나 건드릴 수 없을 것이다!',
      },
      {
        id: 'L',
        name: '클로에 아스트라이아',
        age: '31세',
        role: '엘리트 마법 교사',
        quote: '크읏... 이런 불순한 마나에 교육자인 제가 휘둘리다니... 아아, 조금 더... 담아주세요...',
      },
    ],
  },
  {
    id: 'wolfhart',
    name: '가문 볼프하르트',
    description: '오직 강함만을 추구하며 전장을 지배하는 제국의 검이자 기사가문.',
    icon: Sword,
    color: 'text-red-400',
    characters: [
      {
        id: 'F',
        name: '볼프하르트 프레데리카',
        age: '31세',
        role: '무패의 여전사',
        quote: '하하하! 훌륭하군! 당신의 피가 끊임없이 힘을 주입해주고 있어! 제국군은 내가 모두 쓸어주지!',
      },
      {
        id: 'E',
        name: '볼프하르트 이자벨',
        age: '31세',
        role: '방탕한 검호',
        quote: '뭐 해? 오늘 밤은 길고, 침대는 넓어. 칼부림보단 서로의 온기를 나누는 게 낫지 않아?',
      },
      {
        id: 'C',
        name: '볼프하르트 레아',
        age: '31세',
        role: '거친 창술사',
        quote: '복잡한 셈법은 질색이야! 내 심장을 뛰게 만든 이상, 넌 내 거다!',
      },
      {
        id: 'D',
        name: '볼프하르트 에클레르',
        age: '31세',
        role: '이계의 검사',
        quote: '이세계의 마력... 흥미롭네. 당신의 힘이 깃든 내 검이 얼마나 짐승들을 찢어발길지 기대돼.',
      },
    ],
  },
  {
    id: 'others',
    name: '디 아더스',
    description: '신분, 종족, 세계를 불문하고 X스칼리버의 힘에 이끌려 모여든 자들.',
    icon: Moon,
    color: 'text-blue-400',
    characters: [
      {
        id: 'B',
        name: '마리벨',
        age: '170세 이상',
        role: '서큐버스 여왕',
        quote: '당신의 체액 한 방울이면 대륙의 역사가 바뀝니다. 나의 왕이시여, 오늘 밤은 누구를 투신으로 만들까요?',
      },
      {
        id: 'G',
        name: '셀레스티아',
        age: '22세',
        role: '떠돌이 도적단 두목',
        quote: '키히힛! 뒷골목 도적이 하루아침에 영웅이라니! 좋아, 네 힘으로 금고기지 녀석들을 싹 다 털어주마!',
      },
      {
        id: 'I',
        name: '아이리스',
        age: '34세',
        role: '드레곤 슬레이어',
        quote: '...용의 숨결보다, 당신의 손끝이 더 뜨거워. 내 체온... 느껴져?',
      },
      {
        id: 'H',
        name: '아이라',
        age: '21세',
        role: '이세계의 존재',
        quote: '에~ 진짜? 이 힘 완전 쩔잖아! 누나랑 화끈하게 끝까지 놀아볼래?',
      },
    ],
  },
];

function CharacterCard({ character, delay, onSelect }: { character: Character; delay: number; onSelect: (url: string) => void }) {
  const imageUrl = `https://pub-0b830e526da44995bb217229b538b5a1.r2.dev/${character.id}/1.jpg`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay }}
      className="group relative flex flex-col sm:flex-row gap-6 p-6 char-card bg-white/5 hover:bg-[#d4af3708] h-full"
    >
      <div 
        className="relative w-full sm:w-48 h-80 sm:h-auto shrink-0 overflow-hidden border border-white/5 cursor-pointer group/img rounded-lg sm:rounded-none"
        onClick={() => onSelect(imageUrl)}
        title="크게 보기"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 pointer-events-none" />
        <img
          src={imageUrl}
          alt={character.name}
          className="w-full h-full object-cover grayscale-0 opacity-100 sm:grayscale sm:opacity-60 sm:group-hover:grayscale-0 sm:group-hover:opacity-100 transition-all duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 sm:group-[.group\/img]:hover:opacity-100 transition-opacity z-20">
          <span className="text-white/90 border border-white/30 backdrop-blur-md bg-black/40 px-3 py-1.5 rounded-full text-xs font-sans tracking-widest uppercase shadow-lg">
            크게 보기
          </span>
        </div>
        <div className="absolute bottom-4 left-4 right-4 z-20 text-center sm:hidden pointer-events-none">
          <h3 className="font-serif italic font-semibold gold-accent text-xl drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            {character.name}
          </h3>
        </div>
      </div>
      
      <div className="flex flex-col flex-grow justify-center space-y-4">
        <div className="hidden sm:block">
          <span className="house-tag mb-2">
            {character.role} &bull; {character.age}
          </span>
          <h3 className="font-serif italic text-2xl font-bold text-gray-100 group-hover:text-[#d4af37] transition-colors mt-2">
            {character.name}
          </h3>
        </div>
        
        <div className="sm:hidden -mt-2 flex justify-center">
          <span className="house-tag">
            {character.role} &bull; {character.age}
          </span>
        </div>

        <div className="mt-4 ornate-border p-4 bg-gradient-to-br from-[#d4af3711] to-transparent italic gold-accent text-lg leading-relaxed relative flex-grow flex items-center">
          <span className="absolute -top-4 -left-2 text-5xl opacity-20 font-serif leading-none">"</span>
          <p className="px-2 relative z-10 text-gray-200 text-base sm:text-lg md:text-xl font-body leading-relaxed break-keep">{character.quote}</p>
          <span className="absolute -bottom-6 -right-2 text-5xl opacity-20 font-serif leading-none">"</span>
        </div>
      </div>
    </motion.div>
  );
}

function FactionSection({ faction, onSelect }: { faction: Faction; onSelect: (url: string) => void }) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      if (container.children.length === 0) return;
      const scrollLeft = container.scrollLeft;
      const childWidth = container.children[0].clientWidth;
      // gap-4 is 16px
      const itemWidth = childWidth + 16;
      
      const index = Math.round(scrollLeft / itemWidth);
      setActiveIndex(Math.min(Math.max(index, 0), faction.characters.length - 1));
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    // Trigger once on mount
    handleScroll();
    
    return () => container.removeEventListener('scroll', handleScroll);
  }, [faction.characters.length]);

  return (
    <div className="relative">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8 }}
        className="text-center md:text-left mb-16"
      >
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="p-4 ornate-border bg-[#0a0a1a] flex items-center justify-center gold-accent shadow-[0_0_20px_rgba(212,175,55,0.1)]">
            <faction.icon className="w-10 h-10" />
          </div>
          <div className="space-y-3">
            <h2 className="font-serif italic text-4xl md:text-5xl font-bold gold-accent">
              {faction.name}
            </h2>
            <p className="opacity-60 text-lg italic tracking-wide">{faction.description}</p>
          </div>
        </div>
        <div className="mt-8 h-[1px] w-full bg-gradient-to-r from-[rgba(212,175,55,0.4)] via-[rgba(212,175,55,0.1)] to-transparent" />
      </motion.div>

      {/* Grid / Swipeable on Mobile */}
      <div 
        ref={containerRef}
        className="flex sm:grid sm:grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8 overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar pb-4 sm:pb-8 -mx-4 px-4 sm:mx-0 sm:px-0"
      >
        {faction.characters.map((char, index) => (
          <div key={char.id} className="w-[85vw] sm:w-auto shrink-0 snap-center flex flex-col">
            <CharacterCard character={char} delay={index * 0.15} onSelect={onSelect} />
          </div>
        ))}
      </div>
      
      {/* Mobile Indicators */}
      <div className="flex justify-center items-center gap-2 mt-4 pb-6 sm:hidden h-2">
        {faction.characters.map((_, idx) => (
          <div 
            key={idx} 
            className={`h-1.5 rounded-full transition-all duration-300 ${activeIndex === idx ? 'w-6 bg-[#d4af37] opacity-100' : 'w-2 bg-[#d4af37] opacity-30'}`}
          />
        ))}
      </div>
    </div>
  );
}

export default function App() {
  const [selectedImage, setSelectedImage] = React.useState<string | null>(null);

  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-ornate selection:bg-[rgba(212,175,55,0.2)] selection:text-[#d4af37] pb-24 font-body relative">
      
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 md:p-8 cursor-zoom-out"
          >
            <button 
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 md:top-8 md:right-8 p-2 text-white/50 hover:text-white transition-colors"
            >
              <X size={36} />
            </button>
            <motion.img 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={selectedImage}
              className="max-w-full max-h-full object-contain shadow-[0_0_50px_rgba(0,0,0,0.8)] border border-white/10 bg-[#05050a]"
              alt="Enlarged character view"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-4 overflow-hidden border-b border-white/10">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#d4af37]/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#05050a] to-transparent pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative z-10 text-center max-w-4xl mx-auto space-y-12"
        >
          <div className="space-y-4 flex flex-col items-center">
            <span className="house-tag w-fit mb-2">Legendary Relic Awake</span>
            <motion.h1 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.5, delay: 0.2 }}
              className="font-serif italic text-6xl md:text-8xl font-bold gold-accent leading-none"
            >
              X-EXCALIBUR
            </motion.h1>
            <p className="text-xl md:text-2xl opacity-60 max-w-2xl mx-auto mt-4">
              마나와 생명력의 결정체
            </p>
          </div>

          <div className="relative p-6 md:p-10 ornate-border bg-[#0a0a1a] bg-gradient-to-b from-[#d4af3711] to-transparent">
            <p className="text-gray-200 whitespace-pre-wrap leading-relaxed text-sm md:text-base lg:text-lg italic opacity-90">
              {LORE_TEXT}
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="flex flex-col items-center space-y-4 pt-12"
          >
            <p className="text-sm gold-accent tracking-[0.2em] uppercase font-serif italic">The Age of Pure Hearts Strike</p>
            <button 
              onClick={() => handleScroll('factions')}
              className="p-3 rounded-full hover:bg-[rgba(212,175,55,0.1)] transition-colors gold-accent opacity-60 hover:opacity-100 group"
            >
              <ChevronDown className="w-6 h-6 animate-bounce" />
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* Factions Section */}
      <section id="factions" className="relative z-10 max-w-6xl mx-auto px-4 pt-24 space-y-32">
        {FACTIONS.map((faction, i) => (
          <FactionSection key={faction.id} faction={faction} onSelect={setSelectedImage} />
        ))}
      </section>
    </div>
  );
}
