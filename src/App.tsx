import { useState, useEffect, useRef, useCallback } from 'react'
import './App.css'
import adn_icon from "./assets/adn_icon.png"

// Composant Curseur personnalisé
const CustomCursor = () => {
  const dotRef = useRef<HTMLDivElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)
  const outerRef = useRef<HTMLDivElement>(null)
  const [isHovering, setIsHovering] = useState(false)

  const moveCursor = useCallback((e: MouseEvent) => {
    const { clientX, clientY } = e
    
    if (dotRef.current) {
      dotRef.current.style.left = `${clientX}px`
      dotRef.current.style.top = `${clientY}px`
    }
    
    if (innerRef.current) {
      innerRef.current.style.left = `${clientX}px`
      innerRef.current.style.top = `${clientY}px`
    }
    
    if (outerRef.current) {
      outerRef.current.style.left = `${clientX}px`
      outerRef.current.style.top = `${clientY}px`
    }
  }, [])

  const handleMouseOver = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement
    
    // Vérifier si c'est un bouton désactivé
    const button = target.tagName === 'BUTTON' ? target : target.closest('button')
    if (button && (button as HTMLButtonElement).disabled) {
      return
    }
    
    // Vérifier si l'élément a la classe cursor-not-allowed
    if (target.classList.contains('cursor-not-allowed') || target.closest('.cursor-not-allowed')) {
      return
    }
    
    if (
      target.tagName === 'BUTTON' ||
      target.closest('button') ||
      target.classList.contains('cursor-pointer') ||
      target.closest('.cursor-pointer') ||
      (target.onclick !== null) ||
      target.closest('[onclick]')
    ) {
      setIsHovering(true)
    }
  }, [])

  const handleMouseOut = useCallback((e: MouseEvent) => {
    const target = e.target as HTMLElement
    if (
      target.tagName === 'BUTTON' ||
      target.closest('button') ||
      target.classList.contains('cursor-pointer') ||
      target.closest('.cursor-pointer') ||
      (target.onclick !== null) ||
      target.closest('[onclick]')
    ) {
      setIsHovering(false)
    }
  }, [])

  useEffect(() => {
    window.addEventListener('mousemove', moveCursor)
    document.addEventListener('mouseover', handleMouseOver)
    document.addEventListener('mouseout', handleMouseOut)

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      document.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mouseout', handleMouseOut)
    }
  }, [moveCursor, handleMouseOver, handleMouseOut])

  return (
    <>
      <div ref={dotRef} className={`cursor-dot ${isHovering ? 'hover' : ''}`} />
      <div ref={innerRef} className={`cursor-inner ${isHovering ? 'hover' : ''}`} />
      <div ref={outerRef} className={`cursor-outer ${isHovering ? 'hover' : ''}`} />
    </>
  )
}

interface Dinosaur {
  id: string
  name: string
  description: string
  cost: number
  unlocked: boolean
  incomeMultiplier: number
  type: 'carnivore' | 'herbivore' | 'omnivore'
  size: string
  weight: string
  era: string
  rarity: 'commun' | 'rare' | 'épique' | 'légendaire'
}

interface Period {
  id: number
  name: string
  description: string
  unlocked: boolean
  dinosaurs: Dinosaur[]
}

const PERIODS: Period[] = [
  {
    id: 1,
    name: 'Période Trias',
    description: '252 - 201 millions d\'années',
    unlocked: true, // La première période est toujours débloquée
    dinosaurs: [
      {
        id: 'coelophysis',
        name: 'Coelophysis',
        description: 'Petit prédateur agile',
        cost: 100,
        unlocked: false,
        incomeMultiplier: 2.0,
        type: 'carnivore',
        size: '2-3 m',
        weight: '15-30 kg',
        era: 'Trias supérieur',
        rarity: 'commun',
      },
      {
        id: 'plateosaurus',
        name: 'Plateosaurus',
        description: 'Grand herbivore primitif',
        cost: 250,
        unlocked: false,
        incomeMultiplier: 3.0,
        type: 'herbivore',
        size: '6-10 m',
        weight: '600-4000 kg',
        era: 'Trias supérieur',
        rarity: 'rare',
      },
      {
        id: 'eodromaeus',
        name: 'Eodromaeus',
        description: 'Ancêtre des théropodes',
        cost: 500,
        unlocked: false,
        incomeMultiplier: 5.0,
        type: 'carnivore',
        size: '1.5 m',
        weight: '5-7 kg',
        era: 'Trias supérieur',
        rarity: 'rare',
      },
    ],
  },
  {
    id: 2,
    name: 'Période Jurassique',
    description: '201 - 145 millions d\'années',
    unlocked: false,
    dinosaurs: [
      {
        id: 'brachiosaurus',
        name: 'Brachiosaure',
        description: 'Géant au long cou',
        cost: 1000,
        unlocked: false,
        incomeMultiplier: 10.0,
        type: 'herbivore',
        size: '18-26 m',
        weight: '28-58 tonnes',
        era: 'Jurassique supérieur',
        rarity: 'rare',
      },
      {
        id: 'stegosaurus',
        name: 'Stégosaure',
        description: 'Herbivore à plaques dorsales',
        cost: 2500,
        unlocked: false,
        incomeMultiplier: 15.0,
        type: 'herbivore',
        size: '7-9 m',
        weight: '3-5 tonnes',
        era: 'Jurassique supérieur',
        rarity: 'rare',
      },
      {
        id: 'allosaurus',
        name: 'Allosaure',
        description: 'Grand prédateur redoutable',
        cost: 5000,
        unlocked: false,
        incomeMultiplier: 20.0,
        type: 'carnivore',
        size: '8-12 m',
        weight: '1-2 tonnes',
        era: 'Jurassique supérieur',
        rarity: 'épique',
      },
      {
        id: 'diplodocus',
        name: 'Diplodocus',
        description: 'Sauropode au long cou',
        cost: 10000,
        unlocked: false,
        incomeMultiplier: 30.0,
        type: 'herbivore',
        size: '24-27 m',
        weight: '10-16 tonnes',
        era: 'Jurassique supérieur',
        rarity: 'épique',
      },
    ],
  },
  {
    id: 3,
    name: 'Période Crétacé',
    description: '145 - 66 millions d\'années',
    unlocked: false,
    dinosaurs: [
      {
        id: 'tyrannosaurus',
        name: 'Tyrannosaure Rex',
        description: 'Le roi des prédateurs',
        cost: 20000,
        unlocked: false,
        incomeMultiplier: 50.0,
        type: 'carnivore',
        size: '12-13 m',
        weight: '8-14 tonnes',
        era: 'Crétacé supérieur',
        rarity: 'légendaire',
      },
      {
        id: 'triceratops',
        name: 'Tricératops',
        description: 'Herbivore à trois cornes',
        cost: 50000,
        unlocked: false,
        incomeMultiplier: 60.0,
        type: 'herbivore',
        size: '8-9 m',
        weight: '6-12 tonnes',
        era: 'Crétacé supérieur',
        rarity: 'épique',
      },
      {
        id: 'velociraptor',
        name: 'Vélociraptor',
        description: 'Petit prédateur intelligent',
        cost: 100000,
        unlocked: false,
        incomeMultiplier: 80.0,
        type: 'carnivore',
        size: '2 m',
        weight: '15-20 kg',
        era: 'Crétacé supérieur',
        rarity: 'rare',
      },
      {
        id: 'spinosaurus',
        name: 'Spinosaure',
        description: 'Plus grand carnivore connu',
        cost: 250000,
        unlocked: false,
        incomeMultiplier: 100.0,
        type: 'carnivore',
        size: '14-18 m',
        weight: '7-21 tonnes',
        era: 'Crétacé supérieur',
        rarity: 'légendaire',
      },
    ],
  },
]

function App() {
  const [money, setMoney] = useState(0)
  const moneyRef = useRef(0)
  const [baseIncome] = useState(1)
  const [periods, setPeriods] = useState<Period[]>(PERIODS)
  const [currentView, setCurrentView] = useState<'periods' | number>('periods')
  const [totalIncome, setTotalIncome] = useState(1)

  // Synchroniser moneyRef avec money
  useEffect(() => {
    moneyRef.current = money
  }, [money])

  // Vérifier si tous les dinosaures d'une période sont débloqués pour débloquer la période suivante
  useEffect(() => {
    setPeriods(prevPeriods => {
      let hasChanges = false
      const newPeriods = prevPeriods.map((period, index) => {
        // La première période est toujours débloquée
        if (index === 0) return period
        
        // Vérifier si la période précédente a tous ses dinosaures débloqués
        const previousPeriod = prevPeriods[index - 1]
        const allDinosaursUnlocked = previousPeriod.dinosaurs.every(d => d.unlocked)
        
        if (allDinosaursUnlocked && !period.unlocked) {
          hasChanges = true
          return { ...period, unlocked: true }
        }
        
        return period
      })
      
      // Ne mettre à jour que si nécessaire
      return hasChanges ? newPeriods : prevPeriods
    })
  }, [periods])

  // Calcul du revenu total par seconde
  useEffect(() => {
    let income = 0
    
    periods.forEach(period => {
      period.dinosaurs.forEach(dinosaur => {
        if (dinosaur.unlocked) {
          income += baseIncome * dinosaur.incomeMultiplier
        }
      })
    })
    
    if (income === 0) {
      income = baseIncome
    }
    
    setTotalIncome(income)
  }, [periods, baseIncome])

  // Gain automatique d'argent chaque seconde
  useEffect(() => {
    if (totalIncome <= 0) return

    const interval = setInterval(() => {
      setMoney(prev => prev + totalIncome)
    }, 1000)

    return () => clearInterval(interval)
  }, [totalIncome])

  const unlockDinosaur = (periodId: number, dinosaurId: string) => {
    setPeriods(prevPeriods =>
      prevPeriods.map(period => {
        if (period.id !== periodId) return period

        const dinosaur = period.dinosaurs.find(d => d.id === dinosaurId)
        if (!dinosaur) return period

        const currentMoney = moneyRef.current
        if (currentMoney < dinosaur.cost || dinosaur.unlocked) {
          return period
        }

        setMoney(prevMoney => {
          if (prevMoney >= dinosaur.cost) {
            return prevMoney - dinosaur.cost
          }
          return prevMoney
        })

        return {
          ...period,
          dinosaurs: period.dinosaurs.map(d =>
            d.id === dinosaurId ? { ...d, unlocked: true } : d
          ),
        }
      })
    )
  }

  const formatMoney = (amount: number): string => {
    if (amount >= 1e12) return `${(amount / 1e12).toFixed(2)}T`
    if (amount >= 1e9) return `${(amount / 1e9).toFixed(2)}B`
    if (amount >= 1e6) return `${(amount / 1e6).toFixed(2)}M`
    if (amount >= 1e3) return `${(amount / 1e3).toFixed(2)}K`
    return amount.toFixed(0)
  }

  const currentPeriod = typeof currentView === 'number' 
    ? periods.find(p => p.id === currentView) 
    : null

  const unlockedDinosaursCount = (period: Period) => 
    period.dinosaurs.filter(d => d.unlocked).length

  const totalDinosaursCount = (period: Period) => 
    period.dinosaurs.length

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'commun': return 'text-blue-200 border-blue-400/40 bg-blue-900/30'
      case 'rare': return 'text-blue-300 border-blue-500/50 bg-blue-800/40'
      case 'épique': return 'text-cyan-300 border-cyan-500/60 bg-cyan-900/40'
      case 'légendaire': return 'text-blue-400 border-blue-400/70 bg-blue-950/50'
      default: return 'text-blue-200 border-blue-400/40 bg-blue-900/30'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white relative overflow-hidden custom-cursor">
      {/* Curseur personnalisé */}
      <CustomCursor />
      {/* Grille animée futuriste */}
      <div className="futuristic-grid">
        <div className="grid-pattern"></div>
        <div className="grid-pattern-secondary"></div>
        <div className="grid-pattern-tertiary"></div>
        <div className="scanline"></div>
      </div>

      {/* Effets de fond futuriste brutaux */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-25 animate-pulse"></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-cyan-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-16">
        {/* Affichage de l'argent - Design brutal */}
        <div className="bg-slate-900/90 backdrop-blur-lg border-4 border-blue-500/60 p-6 mb-10 shadow-[0_0_30px_rgba(59,130,246,0.5),inset_0_0_20px_rgba(37,99,235,0.2)] transform brutal-corner-cut">
          <div className="flex justify-between items-center">
            <h1 className="text-6xl font-black uppercase mb-2 text-blue-400 text-brutal-shadow tracking-wide">
              MEZOIKO
            </h1>
            <div className="border-2 border-blue-400/50 p-3 bg-slate-800/80 brutal-no-radius">
              <p className="flex items-center text-5xl font-black text-blue-300 gap-3 text-brutal-shadow">
                {formatMoney(money)} <img src={ adn_icon } className='h-14' />
              </p>
            </div>
            <div className="text-right border-2 border-blue-400/50 p-3 bg-slate-800/80">
              <p className="text-xs uppercase tracking-widest text-blue-400/70 mb-1">EXTRACTION/S</p>
              <p className="text-3xl font-black text-cyan-400 text-brutal-shadow">
                +{formatMoney(totalIncome)}/s
              </p>
            </div>
          </div>
        </div>

        {/* Navigation - Brutale */}
        {currentView !== 'periods' && (
          <div className="mb-10">
            <button
              onClick={() => setCurrentView('periods')}
              className="flex items-center gap-3 px-6 py-3 bg-slate-900/80 border-2 border-blue-500/60 text-blue-400 font-bold uppercase tracking-wider hover:bg-blue-950 hover:border-blue-400 hover:text-cyan-300 transition-all duration-200 shadow-[0_0_15px_rgba(59,130,246,0.3)]"
            >
              RETOUR AUX PÉRIODES
            </button>
          </div>
        )}

        {/* Vue des périodes */}
        {currentView === 'periods' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {periods.map((period) => {
              const unlockedCount = unlockedDinosaursCount(period)
              const totalCount = totalDinosaursCount(period)
              const isLocked = !period.unlocked
              const progress = (unlockedCount / totalCount) * 100
              const totalIncome = period.dinosaurs
                .filter(d => d.unlocked)
                .reduce((sum, d) => sum + (baseIncome * d.incomeMultiplier), 0)

              return (
                <div
                  key={period.id}
                  onClick={() => !isLocked && setCurrentView(period.id)}
                  className={`relative bg-slate-900/80 backdrop-blur-lg p-6 border-4 transition-all duration-300 transform ${
                    isLocked
                      ? 'border-blue-900/50 opacity-60 cursor-not-allowed'
                      : period.unlocked
                      ? 'border-blue-500/70 shadow-[0_0_30px_rgba(59,130,246,0.5)] hover:border-blue-400 hover:shadow-[0_0_40px_rgba(59,130,246,0.7)] hover:scale-102 cursor-pointer'
                      : 'border-blue-700/50 cursor-not-allowed'
                  }`}
                >
                  {period.unlocked && (
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 animate-pulse"></div>
                  )}

                  <div className="relative z-10">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-2xl font-bold text-stone-100">{period.name}</h3>
                        </div>
                        <p className="text-gray-300 text-sm mb-2">{period.description}</p>
                        {!isLocked && (
                          <div className="flex items-center gap-3 text-xs">
                            <span className="text-gray-400">Période {period.id}/3</span>
                          </div>
                        )}
                      </div>
                      {isLocked ? (
                        <div className="bg-blue-950/60 px-4 py-2 border-2 border-blue-900/50 flex items-center gap-2">
                          <span className="text-blue-400/60 text-xs font-bold uppercase tracking-wider">VERROUILLÉ</span>
                        </div>
                      ) : (
                        <div className="bg-blue-500/30 px-4 py-2 border-2 border-blue-400/60">
                          <span className="text-blue-300 text-sm font-black">
                            {unlockedCount}/{totalCount}
                          </span>
                        </div>
                      )}
                    </div>

                    {!isLocked && (
                      <div className="space-y-3">
                        {/* Barre de progression - Brutale */}
                        <div className="relative">
                          <div className="w-full h-3 bg-slate-800/80 border-2 border-blue-900/50 overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600 transition-all duration-500"
                              style={{ width: `${progress}%` }}
                            ></div>
                          </div>
                          <p className="text-xs text-blue-400/70 mt-1 text-center font-bold uppercase tracking-wider">
                            {progress.toFixed(0)}% COMPLÉTÉ
                          </p>
                        </div>

                        {/* Stats de la période - Brutales */}
                        <div className="grid grid-cols-2 gap-3 p-4 bg-slate-950/60 border-2 border-blue-800/50">
                          <div className="border-l-4 border-blue-500 pl-3">
                            <p className="text-xs text-blue-400/70 mb-1 uppercase tracking-wider font-bold">EXTRACTION</p>
                            <p className="text-cyan-400 font-black text-base">
                              +{formatMoney(totalIncome)}/s
                            </p>
                          </div>
                          <div className="border-l-4 border-cyan-500 pl-3">
                            <p className="text-xs text-blue-400/70 mb-1 uppercase tracking-wider font-bold">DINOSAURES</p>
                            <p className="text-blue-400 font-black text-base">
                              {unlockedCount} ACTIFS
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {isLocked && (
                      <div className="mt-4 p-4 bg-slate-950/60 border-2 border-blue-900/50">
                        <p className="text-xs text-center text-blue-400/60 font-bold uppercase tracking-wider">
                          DÉBLOQUEZ TOUS LES DINOSAURES DE LA PÉRIODE PRÉCÉDENTE
                        </p>
                      </div>
                    )}

                    {!isLocked && (
                      <div className="mt-4 pt-4 border-t-2 border-blue-800/50">
                        <button className="w-full py-3 text-sm font-black text-blue-400 hover:text-cyan-300 transition-colors uppercase tracking-wider border-2 border-blue-500/40 bg-blue-950/40 hover:bg-blue-900/60">
                          VOIR LES DINOSAURES ({totalCount})
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* Vue des dinosaures d'une période */}
        {currentPeriod && (
          <div>
            <div className="mb-10 text-center bg-slate-900/80 backdrop-blur-lg border-4 border-blue-500/60 p-8 shadow-[0_0_30px_rgba(59,130,246,0.4)] brutal-corner-cut">
              <h2 className="text-5xl font-black mb-3 text-blue-400 text-brutal-shadow uppercase tracking-wide">
                {currentPeriod.name}
              </h2>
              <p className="text-blue-300/80 text-lg mb-6 font-semibold">{currentPeriod.description}</p>
              <div className="flex justify-center gap-8 text-sm">
                <div className="flex items-center gap-3 px-4 py-2 border-2 border-blue-500/40 bg-slate-950/60">
                  <span className="text-blue-400/70 uppercase tracking-wider font-bold">TOTAL: <span className="text-blue-300">{totalDinosaursCount(currentPeriod)}</span></span>
                </div>
                <div className="flex items-center gap-3 px-4 py-2 border-2 border-cyan-500/40 bg-slate-950/60">
                  <span className="text-blue-400/70 uppercase tracking-wider font-bold">DÉBLOQUÉS: <span className="text-cyan-300">{unlockedDinosaursCount(currentPeriod)}</span></span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentPeriod.dinosaurs.map((dinosaur) => {
                const canAfford = money >= dinosaur.cost && !dinosaur.unlocked

                return (
                  <div
                    key={dinosaur.id}
                    className={`relative bg-slate-900/80 backdrop-blur-lg p-6 border-4 transition-all duration-300 transform ${
                      dinosaur.unlocked
                        ? 'border-blue-500/70 shadow-[0_0_40px_rgba(59,130,246,0.6)] scale-100 cursor-not-allowed'
                        : 'border-blue-800/40'
                    } ${canAfford ? 'hover:border-blue-400 hover:shadow-[0_0_50px_rgba(59,130,246,0.8)] hover:scale-102 cursor-pointer' : 'hover:scale-100 cursor-not-allowed'} ${dinosaur.unlocked ? 'ring-4 ring-blue-500/30' : ''}`}
                    onClick={() => !dinosaur.unlocked && unlockDinosaur(currentPeriod.id, dinosaur.id)}
                  >
                    {dinosaur.unlocked && (
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-cyan-500/10 to-blue-600/10 animate-pulse"></div>
                    )}

                    {/* Badge de rareté - Brutal */}
                    <div className={`absolute top-3 right-3 px-3 py-1.5 text-xs font-black border-2 uppercase tracking-wider ${getRarityColor(dinosaur.rarity)}`}>
                      {dinosaur.rarity}
                    </div>

                    <div className="relative z-10">
                      <div className="mb-4">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-2xl font-black text-blue-200">{dinosaur.name}</h3>
                        </div>
                        <p className="text-blue-300/80 text-sm leading-relaxed mb-3">{dinosaur.description}</p>
                        
                        {/* Statut débloqué */}
                        {dinosaur.unlocked && (
                          <div className="inline-flex items-center gap-2 bg-blue-500/30 px-4 py-1.5 border-2 border-blue-400/60 mb-3">
                            <span className="text-cyan-300 text-xs font-black uppercase tracking-wider">ACTIF</span>
                          </div>
                        )}
                      </div>

                      {/* Informations détaillées - Brutales */}
                      <div className="space-y-3 mb-4 p-4 bg-slate-950/60 border-2 border-blue-800/50">
                        <div className="grid grid-cols-2 gap-3 text-xs">
                          <div className="flex items-center gap-2 border-l-2 border-blue-500/50 pl-2">
                            <span className="text-blue-400/70 uppercase tracking-wider font-bold">TYPE:</span>
                            <span className="text-blue-200 capitalize font-semibold">{dinosaur.type}</span>
                          </div>
                          <div className="flex items-center gap-2 border-l-2 border-cyan-500/50 pl-2">
                            <span className="text-blue-400/70 uppercase tracking-wider font-bold">TAILLE:</span>
                            <span className="text-blue-200 font-semibold">{dinosaur.size}</span>
                          </div>
                          <div className="flex items-center gap-2 border-l-2 border-blue-500/50 pl-2">
                            <span className="text-blue-400/70 uppercase tracking-wider font-bold">POIDS:</span>
                            <span className="text-blue-200 font-semibold">{dinosaur.weight}</span>
                          </div>
                          <div className="flex items-center gap-2 border-l-2 border-cyan-500/50 pl-2">
                            <span className="text-blue-400/70 uppercase tracking-wider font-bold">ÈRE:</span>
                            <span className="text-blue-200 font-semibold">{dinosaur.era}</span>
                          </div>
                        </div>
                      </div>

                      {/* Stats de revenu - Brutales */}
                      {dinosaur.unlocked ? (
                        <div className="mb-4 p-4 bg-blue-500/10 border-2 border-cyan-500/40">
                          <div className="flex justify-between items-center">
                            <span className="text-blue-300/80 text-xs font-bold uppercase tracking-wider">EXTRACTION ADN:</span>
                            <span className="text-cyan-400 font-black text-xl text-brutal-shadow">
                              +{formatMoney(baseIncome * dinosaur.incomeMultiplier)}/s
                            </span>
                          </div>
                        </div>
                      ) : (
                        <div className="mb-4 p-4 bg-slate-950/60 border-2 border-blue-900/50">
                          <p className="text-blue-400/60 text-xs text-center mb-1 font-bold uppercase">VERROUILLÉ</p>
                          <p className="text-blue-400/70 text-xs text-center uppercase tracking-wider mb-2">Extraction après déblocage:</p>
                          <p className="text-cyan-400 text-base font-black text-center mt-1">
                            +{formatMoney(baseIncome * dinosaur.incomeMultiplier)}/s
                          </p>
                        </div>
                      )}

                      <div className="mt-4 pt-4 border-t-2 border-blue-800/50">
                        <button
                          className={`w-full py-4 font-black transition-all duration-300 uppercase tracking-wider border-2 ${
                            canAfford
                              ? 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white shadow-[0_0_30px_rgba(59,130,246,0.6)] transform hover:scale-102 border-blue-400/60'
                              : dinosaur.unlocked
                              ? 'bg-blue-600/50 text-blue-200 border-blue-500/30'
                              : 'bg-slate-800/50 text-blue-400/40 border-blue-900/50'
                          }`}
                          disabled={!canAfford || dinosaur.unlocked}
                        >
                          {dinosaur.unlocked ? (
                            <div className="flex items-center justify-center gap-2">
                              <span>DÉBLOQUÉ</span>
                            </div>
                          ) : (
                            <div className="flex items-center justify-center gap-2">
                              <span>DÉBLOQUER</span>
                              <span className="ml-1">({formatMoney(dinosaur.cost)})</span>
                            </div>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Stats en bas - Panneau brutal */}
        <div className="mt-10 bg-slate-900/90 backdrop-blur-lg border-4 border-blue-500/60 p-8 shadow-[0_0_40px_rgba(59,130,246,0.4)] brutal-corner-cut">
          <h3 className="text-3xl font-black text-center mb-8 text-blue-400 uppercase tracking-wide text-brutal-shadow">STATISTIQUES</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-950/80 p-6 border-4 border-blue-500/50 brutal-corner-cut">
              <div className="flex items-center justify-between mb-3">
                <span className="text-blue-400/70 text-xs uppercase tracking-widest font-bold">DINOSAURES DÉBLOQUÉS</span>
              </div>
              <p className="text-4xl font-black text-cyan-400 text-brutal-shadow mb-3">
                {periods.reduce((sum, p) => sum + unlockedDinosaursCount(p), 0)}
                <span className="text-xl text-blue-400/60"> / {periods.reduce((sum, p) => sum + totalDinosaursCount(p), 0)}</span>
              </p>
              <div className="mt-3 h-2 bg-slate-800 border-2 border-blue-900/50 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-600 transition-all duration-300"
                  style={{ width: `${(periods.reduce((sum, p) => sum + unlockedDinosaursCount(p), 0) / periods.reduce((sum, p) => sum + totalDinosaursCount(p), 0)) * 100}%` }}
                ></div>
              </div>
            </div>

            <div className="bg-slate-950/80 p-6 border-4 border-cyan-500/50 brutal-corner-cut">
              <div className="flex items-center justify-between mb-3">
                <span className="text-blue-400/70 text-xs uppercase tracking-widest font-bold">EXTRACTION TOTALE</span>
              </div>
              <p className="text-4xl font-black text-blue-400 text-brutal-shadow mb-3">
                {formatMoney(totalIncome)}<span className="text-xl text-blue-400/60">/s</span>
              </p>
              <p className="text-xs text-blue-400/60 mt-2 uppercase tracking-wider font-bold">
                {periods.reduce((sum, p) => sum + unlockedDinosaursCount(p), 0)} DINOSAURES ACTIFS
              </p>
            </div>

            <div className="bg-slate-950/80 p-6 border-4 border-blue-500/50 brutal-corner-cut">
              <div className="flex items-center justify-between mb-3">
                <span className="text-blue-400/70 text-xs uppercase tracking-widest font-bold">PÉRIODES ACTIVES</span>
              </div>
              <p className="text-4xl font-black text-cyan-400 text-brutal-shadow mb-3">
                {periods.filter(p => p.unlocked).length}
                <span className="text-xl text-blue-400/60"> / {periods.length}</span>
              </p>
              <p className="text-xs text-blue-400/60 mt-2 uppercase tracking-wider font-bold">
                {periods.filter(p => p.unlocked && unlockedDinosaursCount(p) === totalDinosaursCount(p)).length} COMPLÈTES
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App