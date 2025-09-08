import { motion } from "framer-motion"
import { useState } from "react"
import { Heart, Star } from "lucide-react"

export default function GetWellSoon() {
  const [count, setCount] = useState(0)
  const [showLetter, setShowLetter] = useState(false)

  const messages = [
    
    "Get Well Soon 💖"
    
  ]

  const randomMessage = messages[Math.floor(Math.random() * messages.length)]

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-pink-100 to-blue-100 text-center p-6 relative overflow-hidden">
      {/* Judul */}
      <motion.h1
        className="text-4xl md:text-5xl font-bold text-pink-600 drop-shadow-lg"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        Cepat Sembuh, Lauuu! 🌙✨
      </motion.h1>

      {/* Pesan random */}
      <motion.p
        className="mt-6 text-lg md:text-xl text-gray-700 max-w-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        {randomMessage}
      </motion.p>

      {/* Tombol interaktif */}
      <div className="mt-8 flex gap-4">
        <motion.button
          whileTap={{ scale: 0.9 }}
          className="px-6 py-3 bg-pink-500 text-white font-semibold rounded-2xl shadow-lg hover:bg-pink-600"
          onClick={() => setCount(count + 1)}
        >
          Kirim Semangat ({count})
        </motion.button>

        <motion.button
          whileTap={{ scale: 0.9 }}
          className="px-6 py-3 bg-blue-500 text-white font-semibold rounded-2xl shadow-lg hover:bg-blue-600"
          onClick={() => setShowLetter(true)}
        >
          Buka Surat 📩
        </motion.button>
      </div>

      {/* Animasi hati */}
      <div className="relative mt-10 flex flex-wrap gap-3 justify-center">
        {Array.from({ length: count }).map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: -50, opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Heart className="text-pink-500 w-8 h-8" fill="pink" />
          </motion.div>
        ))}
      </div>

      {/* Surat animasi dengan karakter lucu */}
      {showLetter && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 flex items-center justify-center bg-black/40 z-50"
          onClick={() => setShowLetter(false)}
        >
          <motion.div
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-xl p-8 max-w-md text-center relative"
          >
            {/* Karakter lucu yang memegang surat */}
            <div className="flex justify-center mb-4">
              <img 
                src="/kucing.jpg" 
                alt="Karakter lucu pegang surat" 
                className="w-32 h-32"
              />
            </div>

            {/* Isi surat */}
            <h2 className="text-2xl font-bold text-gray-700 mb-4">Letter 4 u💌</h2>
            <p className="text-gray-600">
              Cepat sembuh!! Jangan main emel dlu, ntar pas dah sembuh baru gw gendong lagi semoga sakitnya cuma sehari, biar bisa gw bully lu lagi ✨
            </p>
          </motion.div>
        </motion.div>
      )}

      {/* Hiasan bintang */}
      <div className="absolute top-10 left-10 animate-bounce"><Star className="w-6 h-6 text-yellow-400" /></div>
      <div className="absolute top-20 right-20 animate-pulse"><Star className="w-8 h-8 text-yellow-400" /></div>
      <div className="absolute bottom-16 left-20 animate-spin-slow"><Star className="w-10 h-10 text-yellow-400" /></div>
    </div>
  )
}
