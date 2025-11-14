"use client"

import { useState, useEffect, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Play, Pause, Sun, Moon, Calendar, Clock, MapPin, Heart, Sparkles, ChevronLeft, ChevronRight, Star, Palette, Circle, Wand2, ShoppingBag, Gift, Sparkle, Award, Users } from 'lucide-react'
import { Button } from "@/components/ui/button"
import Image from "next/image"

const galleryImages = [
  "/3.webp",
  "/4.webp",
  "/6.webp",
  "/7.webp",
  "/8.webp",
  "/9.webp",
  "/10.webp",
  "/11.webp",
  "/12.webp",
  "/13.webp",
  "/14.webp",
  "/15.webp",
  "/16.webp",
  "/17.webp",
  "/18.webp",
  "/19.webp",
]

const makeupCategories = [
  {
    name: "Здоровье",
    icon: Circle,
    description: "Советы для тела и души.",
    color: "from-red-500/20 to-pink-500/20"
  },
  {
    name: "Спорт",
    icon: Palette,
    description: "Активный образ жизни и тренировки.",
    color: "from-amber-500/20 to-orange-500/20"
  },
  {
    name: "Питание",
    icon: Sparkles,
    description: "Правильное питание и полезные диеты.",
    color: "from-purple-500/20 to-indigo-500/20"
  },
  {
    name: "Красота",
    icon: Heart,
    description: "Уход за кожей, мода и макияж.",
    color: "from-rose-500/20 to-pink-500/20"
  },
  {
    name: "Парфюмерия",
    icon: Wand2,
    description: "Мир ароматов и советы по выбору.",
    color: "from-gray-500/20 to-slate-500/20"
  },
  {
    name: "Витамины",
    icon: Star,
    description: "Важные вещества для здоровья организма.",
    color: "from-teal-500/20 to-cyan-500/20"
  }
]

const productFeatures = [
  {
    icon: Award,
    title: "Премиум качество",
    description: "Только сертифицированная продукция"
  },
  {
    icon: Sparkle,
    title: "Эксклюзивные коллекции",
    description: "Уникальные оттенки и формулы"
  },
  {
    icon: Users,
    title: "Профессиональные консультации",
    description: "Помощь в выборе идеального образа"
  },
  {
    icon: Gift,
    title: "Специальные предложения",
    description: "Выгодные акции для наших гостей"
  }
]


export default function BirthdayLandingPage() {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [isMusicPlaying, setIsMusicPlaying] = useState(false)
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })
  const [currentSlide, setCurrentSlide] = useState(0)

  // Birthday date - November 17, 2025 at 11:00
  const birthdayDate = useMemo(() => new Date(2025, 10, 17, 11, 0, 0), []) // Month is 0-indexed, so 10 = November

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime()
      const distance = birthdayDate.getTime() - now

      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        })
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [birthdayDate])

  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % galleryImages.length)
    }, 4000) // Change slide every 4 seconds

    return () => clearInterval(slideTimer)
  }, [galleryImages.length])


  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % galleryImages.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? "dark" : ""}`}>
      {/* Video Background */}
      <div className="fixed inset-0 z-0">
        <video autoPlay loop muted={!isMusicPlaying} playsInline className="w-full h-full object-cover">
          <source src="/vid.MP4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-teal-500/30 via-cyan-500/25 to-teal-600/35 dark:from-cyan-900/50 dark:via-teal-900/45 dark:to-cyan-800/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
      </div>

      {/* Controls */}
      <div className="fixed top-4 right-4 z-50 flex gap-2">
        <Button
          onClick={() => setIsMusicPlaying(!isMusicPlaying)}
          size="icon"
          className="bg-white/20 backdrop-blur-sm hover:bg-white/30 border-white/20"
        >
          {isMusicPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </Button>
        <Button
          onClick={() => setIsDarkMode(!isDarkMode)}
          size="icon"
          className="bg-white/20 backdrop-blur-sm hover:bg-white/30 border-white/20"
        >
          {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
      </div>

      {/* Main Content */}
      <div className="relative z-20">
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center px-4">
          <div className="text-center max-w-4xl mx-auto">
          
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 1, type: "spring" }}
              className="mb-8"
            >
              <div className="inline-flex items-center gap-3 bg-gradient-to-r from-teal-500/20 via-cyan-500/20 to-teal-500/20 backdrop-blur-md rounded-full px-6 py-3 border-2 border-teal-400/30 shadow-lg glow-effect">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles className="h-6 w-6 text-teal-300" />
                </motion.div>
                <span className="text-white font-bold text-lg">Магазин косметики и красоты</span>
                <motion.div
                  animate={{ rotate: [360, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                >
                  <Sparkles className="h-6 w-6 text-cyan-300" />
                </motion.div>
              </div>
            </motion.div>

            <motion.h1
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-6"
            >
              <span className="bg-gradient-to-r from-teal-300 via-cyan-300 via-teal-300 to-cyan-300 bg-clip-text text-transparent animate-gradient inline-block" style={{ backgroundSize: '200% auto' }}>
                Открытие магазина
              </span>
              <br />
              <span className="text-4xl md:text-5xl lg:text-6xl bg-gradient-to-r from-teal-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent inline-block mt-2">
                Siberian Wellness
              </span>
            </motion.h1>

            <motion.h2
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-2xl md:text-4xl lg:text-5xl font-semibold text-white mb-6 leading-tight"
            >
              Мир здоровья, красоты и энергии
              <br />
              <span className="text-xl md:text-2xl lg:text-3xl text-white/90">для вашей красоты</span>
            </motion.h2>

            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="text-lg md:text-xl lg:text-2xl text-white/95 max-w-3xl mx-auto mb-10 leading-relaxed font-medium"
            >
              Откройте для себя мир природного здоровья, профессиональной косметики и энергии спорта!
              Создайте свой неповторимый образ вместе с Siberian Wellness.
              <br />
              <span className="text-teal-300 font-semibold">БАД | Косметика | Парфюмерия| Спортпит</span>
            </motion.p>
            
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="flex flex-wrap justify-center gap-4 mb-8"
            >
              {["💄 Профессиональная косметика", "✨ Эксклюзивные коллекции", "🌟 Премиум качество"].map((badge, index) => (
                <motion.div
                  key={index}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 1 + index * 0.1, type: "spring" }}
                  className="bg-white/10 backdrop-blur-md rounded-full px-4 py-2 border border-white/20 text-white text-sm font-medium"
                >
                  {badge}
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              className="bg-white/10 backdrop-blur-md rounded-2xl p-8 mb-8 border border-white/20"
            >
              <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-white">
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-teal-400" />
                  <span className="text-lg">17-ноябр, 2025</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-cyan-400" />
                  <span className="text-lg">11:00</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-teal-400" />
                  <span className="text-lg">Янгиюл, Адамари, 1-этаж</span>
                </div>
              </div>
            </motion.div>

            {/* <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.8 }}
              className="bg-gradient-to-r from-teal-500/10 via-cyan-500/10 to-teal-500/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 max-w-3xl mx-auto"
            >
              <p className="text-white/90 text-lg md:text-xl text-center leading-relaxed">
                "Дорогие мои друзья! От всего сердца приглашаю вас на празднование дня рождения нашей любимой Малики! 
                Давайте вместе отметим этот особенный день и создадим незабываемые воспоминания, полные радости, смеха и тепла! 
                Ваше присутствие сделает этот праздник по-настоящему волшебным! 🎉💖✨"
              </p>
            </motion.div>
           */}
          </div>
        </section>

        {/* Countdown Timer */}
        <section className="py-20 px-4 relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-teal-500/5 to-transparent" />
          <div className="max-w-6xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-12"
            >
              <div className="inline-flex items-center gap-3 mb-4">
                <Clock className="h-8 w-8 text-teal-400" />
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
                  До торжественного открытия
                </h3>
                <Clock className="h-8 w-8 text-cyan-400" />
              </div>
              <p className="text-xl md:text-2xl text-teal-300 font-semibold">
                осталось совсем немного!
              </p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {Object.entries(timeLeft).map(([unit, value], index) => (
                <motion.div
                  key={unit}
                  initial={{ scale: 0, opacity: 0, y: 50 }}
                  whileInView={{ scale: 1, opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5, type: "spring" }}
                  whileHover={{ scale: 1.05, y: -5 }}
                  className="group relative overflow-hidden bg-gradient-to-br from-teal-500/30 via-cyan-500/20 to-teal-600/30 backdrop-blur-xl rounded-3xl p-6 md:p-8 border-2 border-white/30 hover:border-teal-400/50 shadow-2xl transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-teal-400/10 to-cyan-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative z-10">
                    <motion.div
                      key={value}
                      initial={{ scale: 1.2, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="text-5xl md:text-7xl lg:text-8xl font-extrabold bg-gradient-to-r from-teal-200 via-cyan-200 to-teal-200 bg-clip-text text-transparent mb-3 drop-shadow-lg"
                    >
                      {value.toString().padStart(2, "0")}
                    </motion.div>
                    <div className="text-white/90 text-sm md:text-base lg:text-lg font-semibold capitalize">
                      {unit === "days" ? "Дней" : unit === "hours" ? "Часов" : unit === "minutes" ? "Минут" : "Секунд"}
                    </div>
                  </div>
                  <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-teal-400/20 rounded-full blur-2xl group-hover:bg-teal-400/30 transition-colors duration-300" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>     

        {/* Gallery Section */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="inline-flex items-center gap-3 mb-4"
              >
                <Sparkles className="h-8 w-8 text-teal-400" />
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
                  Коллекция косметики
                </h3>
                <Sparkles className="h-8 w-8 text-cyan-400" />
              </motion.div>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="text-center text-white/90 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed"
              >
                Откройте для себя мир премиум косметики: профессиональные средства для макияжа,
                ухода за кожей и создания идеального образа. Каждое средство — это произведение искусства.
              </motion.p>
            </div>

            {/* Modern Slider */}
            <div className="relative max-w-4xl mx-auto">
              {/* Main Slider Container */}
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-500/10 to-cyan-600/10 backdrop-blur-sm border border-white/20 p-4">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentSlide}
                      initial={{ opacity: 0, x: 80, scale: 0.96 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: -80, scale: 0.96 }}
                      transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
                      className="absolute inset-0 cursor-pointer"
                      onClick={() => setSelectedImage(galleryImages[currentSlide])}
                    >
                      <Image
                        src={galleryImages[currentSlide] || "/placeholder.svg"}
                        alt={`Gallery image ${currentSlide + 1}`}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                      {/* Image Info Overlay */}
                      <div className="absolute bottom-6 left-6 text-white">
                        <div className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 text-sm font-semibold mb-2">
                          {currentSlide + 1} / {galleryImages.length}
                        </div>
                      </div>
                      {/* Sparkle Effect */}
                      <motion.div
                        animate={{
                          scale: [1, 1.2, 1],
                          rotate: [0, 180, 360],
                          opacity: [0.5, 1, 0.5],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Number.POSITIVE_INFINITY,
                        }}
                        className="absolute top-6 right-6 text-teal-400"
                      >
                        <Sparkles className="h-8 w-8" />
                      </motion.div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Navigation Arrows */}
                <Button
                  onClick={prevSlide}
                  size="icon"
                  className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 border-white/20 rounded-full w-12 h-12"
                >
                  <ChevronLeft className="h-6 w-6" />
                </Button>

                <Button
                  onClick={nextSlide}
                  size="icon"
                  className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 border-white/20 rounded-full w-12 h-12"
                >
                  <ChevronRight className="h-6 w-6" />
                </Button>
              </div>

              {/* Thumbnail Navigation */}
              <div className="flex justify-center mt-6 gap-3">
                {galleryImages.map((image, index) => (
                  <motion.button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`relative overflow-hidden rounded-xl transition-all duration-300 ${
                      index === currentSlide
                        ? "ring-2 ring-teal-400 scale-110"
                        : "hover:scale-105 opacity-70 hover:opacity-100"
                    }`}
                    whileHover={{ scale: index === currentSlide ? 1.1 : 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Image
                      src={image || "/placeholder.svg"}
                      alt={`Thumbnail ${index + 1}`}
                      width={80}
                      height={60}
                      className="object-cover"
                    />
                    {index === currentSlide && (
                      <motion.div
                        layoutId="activeSlide"
                        className="absolute inset-0 bg-teal-400/20 backdrop-blur-sm"
                        transition={{ duration: 0.3 }}
                      />
                    )}
                  </motion.button>
                ))}
              </div>

              {/* Progress Bar */}
              <div className="mt-6 max-w-md mx-auto">
                <div className="flex justify-between text-white/60 text-sm mb-2">
                  <span>Автоматическая смена</span>
                  <span>
                    {currentSlide + 1} / {galleryImages.length}
                  </span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-1 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-teal-400 to-cyan-400"
                    initial={{ width: "0%" }}
                    animate={{ width: `${((currentSlide + 1) / galleryImages.length) * 100}%` }}
                    transition={{ duration: 0.5 }}
                  />
                </div>
              </div>

              {/* Background Decorative Elements */}
              <div className="absolute -top-10 -left-10 w-32 h-32 bg-teal-400/5 rounded-full blur-2xl" />
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-cyan-400/5 rounded-full blur-2xl" />
            </div>
          </div>
        </section>

        {/* Makeup Categories Section */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <div className="inline-flex items-center gap-3 mb-4">
                <Palette className="h-8 w-8 text-teal-400" />
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
                  Категории продукции
                </h3>
                <Palette className="h-8 w-8 text-cyan-400" />
              </div>
              <p className="text-white/90 text-lg md:text-xl max-w-3xl mx-auto">
                Широкий ассортимент профессиональной косметики для создания идеального образа
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {makeupCategories.map((category, index) => {
                const Icon = category.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 50, scale: 0.9 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl border-2 border-white/20 p-8 hover:border-teal-400/50 transition-all duration-300"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300 from-teal-500/10 to-cyan-500/10" />
                    <div className="relative z-10">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500/20 to-cyan-500/20 mb-6 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="h-8 w-8 text-teal-300" />
                      </div>
                      <h4 className="text-2xl font-bold text-white mb-3">{category.name}</h4>
                      <p className="text-white/70 text-sm">{category.description}</p>
                      <div className="mt-6 flex items-center gap-2 text-teal-400 group-hover:translate-x-2 transition-transform duration-300">
                        <span className="text-sm font-semibold">Подробнее</span>
                        <ChevronRight className="h-4 w-4" />
                      </div>
                    </div>
                    <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-teal-400/10 rounded-full blur-2xl group-hover:bg-teal-400/20 transition-colors duration-300" />
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Product Features Section */}
        <section className="py-20 px-4">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <div className="inline-flex items-center gap-3 mb-4">
                <Star className="h-8 w-8 text-teal-400" />
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
                  Почему выбирают нас
                </h3>
                <Star className="h-8 w-8 text-cyan-400" />
              </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {productFeatures.map((feature, index) => {
                const Icon = feature.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    whileHover={{ y: -10 }}
                    className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:border-teal-400/50 transition-all duration-300 text-center"
                  >
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-teal-500/30 to-cyan-500/30 mb-4">
                      <Icon className="h-7 w-7 text-teal-300" />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">{feature.title}</h4>
                    <p className="text-white/70 text-sm">{feature.description}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Store Location Section */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center mb-12"
            >
              <div className="inline-flex items-center gap-3 mb-4">
                <MapPin className="h-8 w-8 text-teal-400" />
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white">
                  Наш магазин
                </h3>
                <MapPin className="h-8 w-8 text-cyan-400" />
              </div>
              <p className="text-white/90 text-lg md:text-xl max-w-3xl mx-auto">
                Приходите к нам и откройте для себя мир профессиональной косметики
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8 items-start">
              {/* Restaurant Info */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="space-y-6"
              >
                {/* Restaurant Card */}
                <div className="bg-gradient-to-br from-teal-100/20 via-cyan-50/15 to-teal-100/20 backdrop-blur-xl rounded-3xl p-8 border-2 border-white/30 shadow-2xl relative overflow-hidden">
                  {/* Background decorations */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-5 left-5 w-16 h-16 bg-teal-400 rounded-full blur-xl"></div>
                    <div className="absolute bottom-5 right-5 w-20 h-20 bg-cyan-400 rounded-full blur-xl"></div>
                  </div>

                  <div className="relative z-10">
                    <motion.div
                      animate={{
                        scale: [1, 1.1, 1],
                        rotate: [0, 5, -5, 0],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Number.POSITIVE_INFINITY,
                      }}
                      className="text-center mb-6"
                    >
                      <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-teal-500/30 to-cyan-500/30">
                        <ShoppingBag className="h-10 w-10 text-teal-300" />
                      </div>
                    </motion.div>

                    <h4 className="text-2xl md:text-3xl font-bold text-white dark:text-white text-center mb-4">
                      Siberian Wellness
                    </h4>

                    <div className="space-y-4 text-white dark:text-white">
                      <div className="flex items-center gap-3">
                        <MapPin className="h-5 w-5 text-teal-400 flex-shrink-0" />
                        <span className="text-base">Янгиюл, эски Адамари, 1-чи этаж</span>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <Clock className="h-5 w-5 text-cyan-400 flex-shrink-0" />
                        <span className="text-base">Ежедневно: 11:00 - 12:00</span>
                      </div>

                      <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-3">
                          <span className="text-teal-400 text-lg">📞</span>
                          <span className="text-base">+998 97-549-99-79</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-teal-400 text-lg">📞</span>
                          <span className="text-base">+998 97-112-29-57</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-cyan-400 text-lg">🏢</span>
                        <span className="text-base">Siberian Wellness</span>
                      </div>
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                      className="mt-6 text-center"
                    >
                      <Button
                        asChild
                        className="bg-gradient-to-r from-teal-500 via-cyan-500 to-teal-600 hover:from-teal-600 hover:via-cyan-600 hover:to-teal-700 text-white font-bold px-6 py-3 rounded-full shadow-2xl hover:shadow-teal-500/50 transition-all duration-300"
                      >
                        <a href="https://www.google.com/maps?q=41.123383,69.063007&ll=41.123383,69.063007&z=16" target="_blank" rel="noopener noreferrer">
                          <MapPin className="mr-2 h-4 w-4" />
                          Посмотреть на карте
                        </a>
                      </Button>
                    </motion.div>
                  </div>
                </div>

                {/* Restaurant Images */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="grid grid-cols-2 gap-4"
                >
                  <div className="relative overflow-hidden rounded-2xl aspect-square group">
                    <Image
                      src="/gal1.webp"
                      alt="Restaurant Interior"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="text-sm font-semibold"></p>
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-2xl aspect-square group">
                    <Image
                      src="/gal2.webp"
                      alt="Restaurant Dining"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="text-sm font-semibold"></p>
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-2xl aspect-square group">
                    <Image
                      src="/gal5.webp"
                      alt="Restaurant Food"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="text-sm font-semibold"></p>
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-2xl aspect-square group">
                    <Image
                      src="/gal4.webp"
                      alt="Restaurant Terrace"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-4 left-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="text-sm font-semibold"></p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* Map Section */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="space-y-6"
              >
                {/* Interactive Map */}
                <div className="bg-gradient-to-br from-teal-100/20 via-cyan-50/15 to-teal-100/20 backdrop-blur-xl rounded-3xl p-6 border-2 border-white/30 shadow-2xl relative overflow-hidden">
                  <div className="relative z-10">
                    <h5 className="text-xl font-bold text-white dark:text-white text-center mb-4">
                      Карта расположения
                    </h5>
                    
                    <div className="relative overflow-hidden rounded-2xl aspect-[4/3] bg-gray-200">
                      <iframe
                        src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d2996.5!2d69.063007!3d41.123383!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2s!4v1699900000000"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="rounded-2xl"
                      />
                      
                      {/* Map overlay for styling */}
                      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-teal-500/10 to-transparent rounded-2xl" />
                    </div>

                    {/* Distance Info */}
                    <div className="mt-4 grid grid-cols-2 gap-4 text-center">
                      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20">
                        <div className="text-teal-400 text-lg mb-1">🚗</div>
                        <div className="text-white text-sm font-semibold">На машине</div>
                        <div className="text-white/80 text-xs">15-20 минут</div>
                      </div>
                      
                      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20">
                        <div className="text-cyan-400 text-lg mb-1">🚇</div>
                        <div className="text-white text-sm font-semibold">На метро</div>
                        <div className="text-white/80 text-xs">25-30 минут</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Additional Info */}
                <div className="bg-gradient-to-br from-teal-100/20 via-cyan-50/15 to-teal-100/20 backdrop-blur-xl rounded-3xl p-6 border-2 border-white/30 shadow-2xl">
                  <h5 className="text-lg font-bold text-white dark:text-white text-center mb-4">
                    Дополнительная информация
                  </h5>
                  
                    <div className="space-y-3 text-white dark:text-white text-sm">
                    <div className="flex items-center gap-3">
                      <span className="text-teal-400">✨</span>
                      <span>Профессиональные консультации</span>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <span className="text-teal-400">✨</span>
                      <span>Широкий ассортимент</span>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <span className="text-teal-400">✨</span>
                      <span>Премиум качество</span>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <span className="text-teal-400">✨</span>
                      <span>Эксклюзивные коллекции</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-teal-400">✨</span>
                      <span>Специальные предложения</span>
                    </div>
                  </div>

                  {/* Floating decorative elements */}
                  {Array.from({ length: 8 }, (_, i) => (
                    <motion.div
                      key={i}
                      className="absolute text-teal-300/30"
                      style={{
                        top: `${10 + Math.random() * 80}%`,
                        left: `${5 + Math.random() * 90}%`,
                      }}
                      animate={{
                        y: [-10, -20, -10],
                        opacity: [0.3, 0.6, 0.3],
                        scale: [0.8, 1.1, 0.8],
                        rotate: [0, 180, 360],
                      }}
                      transition={{
                        duration: 4 + Math.random() * 2,
                        repeat: Number.POSITIVE_INFINITY,
                        delay: i * 0.5,
                      }}
                    >
                      {i % 4 === 0 ? "💄" : i % 4 === 1 ? "✨" : i % 4 === 2 ? "🌟" : "💫"}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Telegram Button */}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="relative max-w-4xl max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={selectedImage || "/placeholder.svg"}
                alt="Gallery image"
                width={800}
                height={800}
                className="object-contain rounded-2xl"
              />
              <Button
                onClick={() => setSelectedImage(null)}
                size="icon"
                className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm hover:bg-white/30"
              >
                ×
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
