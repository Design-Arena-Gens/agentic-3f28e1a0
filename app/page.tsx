'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const storyChapters = [
  {
    title: "भानगढ़ की रहस्यमयी शाम",
    content: `भानगढ़ का नाम लेते ही वहाँ के पत्थर भी सुनने लगते हैं। राजकुमारी रत्नावली अपने कक्ष की खिड़की से उस ढलते सूरज को देख रही थी। उसकी आँखों में एक अजीब-सा सन्नाटा था — जैसे वह उस सूर्य को विदा नहीं कर रही, बल्कि उसे रोकने की कोशिश कर रही हो।`,
    image: "🌅"
  },
  {
    title: "राजकुमारी रत्नावली",
    content: `उसके बाल खुले थे, माथे पर हल्की पसीने की चमक थी। बाहर से ढोल-नगाड़ों की आवाज़ें आ रही थीं — आज उसके पिता, राजा माधो सिंह, ने जयपुर दरबार के राजदूतों का स्वागत रखा था। लेकिन रत्नावली का मन वहाँ नहीं था। उसका मन एक अनजान बेचैनी से भरा था।`,
    image: "👑"
  },
  {
    title: "दासी चंपा का संदेश",
    content: `उसकी दासी चंपा धीरे से बोली — "राजकुमारी, महाराज पूछ रहे थे, आप सभा में क्यों नहीं आईं?" रत्नावली ने बिना उसकी ओर देखे कहा — "उन्हें कह दो… आज मेरा सिर भारी है।" चंपा ने सिर झुकाया और चली गई।`,
    image: "🕊️"
  },
  {
    title: "तांत्रिक सिंधु",
    content: `दरवाज़ा बंद होते ही रत्नावली ने एक लंबी सांस ली। उसकी नज़र नीचे बगीचे की ओर गई — जहाँ एक साधारण वस्त्रों में कोई युवक पत्थर की बेंच पर बैठा था। हाथ में कोई पुराना स्क्रॉल था, और आँखों में ऐसी चमक जो किसी विद्वान से अधिक किसी दीवाने में होती है।`,
    image: "🔮"
  },
  {
    title: "नियति का संकेत",
    content: `वह सिंधु था — नगर का तांत्रिक। लोग कहते थे वह शक्तिशाली है, लेकिन जिनकी नज़रें उसकी नज़रों से मिलती थीं, वे जानते थे कि उसकी शक्ति से कहीं अधिक खतरनाक उसका प्रेम था। और आज की शाम, उस ढलते सूरज के साथ, भानगढ़ की नियति भी बदलने वाली थी।`,
    image: "🌙"
  }
];

export default function Home() {
  const [currentChapter, setCurrentChapter] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);

  useEffect(() => {
    if (isAutoPlaying && currentChapter < storyChapters.length - 1) {
      const timer = setTimeout(() => {
        setCurrentChapter(prev => prev + 1);
      }, 8000);
      return () => clearTimeout(timer);
    } else if (isAutoPlaying && currentChapter === storyChapters.length - 1) {
      setIsAutoPlaying(false);
    }
  }, [currentChapter, isAutoPlaying]);

  const nextChapter = () => {
    if (currentChapter < storyChapters.length - 1) {
      setCurrentChapter(currentChapter + 1);
    }
  };

  const prevChapter = () => {
    if (currentChapter > 0) {
      setCurrentChapter(currentChapter - 1);
    }
  };

  const toggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-950 via-orange-900 to-red-950 flex items-center justify-center p-4 overflow-hidden relative">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-20 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="max-w-4xl w-full relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-amber-100 mb-4 drop-shadow-2xl">
            भानगढ़ की कहानी
          </h1>
          <p className="text-xl text-amber-200/80">
            राजकुमारी रत्नावली और तांत्रिक सिंधु की रहस्यमयी कहानी
          </p>
        </motion.div>

        {/* Story Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-br from-amber-900/40 to-red-900/40 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-2xl border border-amber-500/20"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentChapter}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="min-h-[400px] flex flex-col justify-between"
            >
              {/* Chapter content */}
              <div>
                <div className="text-8xl mb-8 text-center">
                  {storyChapters[currentChapter].image}
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-amber-100 mb-6 text-center">
                  {storyChapters[currentChapter].title}
                </h2>
                <p className="text-lg md:text-xl text-amber-50/90 leading-relaxed text-justify">
                  {storyChapters[currentChapter].content}
                </p>
              </div>

              {/* Progress indicator */}
              <div className="mt-8">
                <div className="flex justify-center items-center gap-2 mb-6">
                  {storyChapters.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentChapter(index)}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        index === currentChapter
                          ? 'w-12 bg-amber-400'
                          : 'w-2 bg-amber-600/40 hover:bg-amber-500/60'
                      }`}
                    />
                  ))}
                </div>

                {/* Controls */}
                <div className="flex justify-center items-center gap-4">
                  <button
                    onClick={prevChapter}
                    disabled={currentChapter === 0}
                    className="px-6 py-3 bg-amber-700/50 hover:bg-amber-600/50 disabled:bg-amber-900/20 disabled:text-amber-700 text-amber-100 rounded-full font-semibold transition-all duration-300 disabled:cursor-not-allowed"
                  >
                    पिछला
                  </button>

                  <button
                    onClick={toggleAutoPlay}
                    className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                      isAutoPlaying
                        ? 'bg-red-700/50 hover:bg-red-600/50 text-red-100'
                        : 'bg-green-700/50 hover:bg-green-600/50 text-green-100'
                    }`}
                  >
                    {isAutoPlaying ? '⏸ रुकें' : '▶ स्वतः चलें'}
                  </button>

                  <button
                    onClick={nextChapter}
                    disabled={currentChapter === storyChapters.length - 1}
                    className="px-6 py-3 bg-amber-700/50 hover:bg-amber-600/50 disabled:bg-amber-900/20 disabled:text-amber-700 text-amber-100 rounded-full font-semibold transition-all duration-300 disabled:cursor-not-allowed"
                  >
                    अगला
                  </button>
                </div>

                {/* Chapter counter */}
                <div className="text-center mt-4 text-amber-300/60">
                  अध्याय {currentChapter + 1} / {storyChapters.length}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="text-center mt-8 text-amber-300/60"
        >
          <p className="text-sm">
            एक प्राचीन कहानी, भानगढ़ के रहस्यमयी किले की...
          </p>
        </motion.div>
      </div>
    </div>
  );
}
