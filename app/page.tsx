'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Brain, Heart } from 'lucide-react'
import TranscriptUpload from './components/TranscriptUpload'
import SummaryGenerator from './components/SummaryGenerator'
import EmailSharer from './components/EmailSharer'

export default function Home() {
  const [transcript, setTranscript] = useState('')
  const [summary, setSummary] = useState('')

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut", type: "spring", stiffness: 100 }
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 relative overflow-hidden">
      {/* Abstract Gradient Blobs */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-pink-400 rounded-full blur-3xl opacity-20 float"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-indigo-400 rounded-full blur-3xl opacity-20 float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 left-1/4 w-[200px] h-[200px] bg-cyan-400 rounded-full blur-3xl opacity-15 float" style={{ animationDelay: '4s' }}></div>
      
      {/* Top Navbar */}
      <motion.nav 
        className="sticky top-0 z-50 backdrop-blur-md bg-white/60 border-b border-white/30 glass-card"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center space-x-3">
            <motion.div 
              className="p-2 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-xl pulse-glow"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <Brain className="w-6 h-6 text-white" />
            </motion.div>
            <h1 className="text-2xl font-semibold gradient-text">
              Summarizer AI
            </h1>
          </div>
        </div>
      </motion.nav>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-12 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-8"
        >
          <motion.div variants={itemVariants}>
            <TranscriptUpload 
              transcript={transcript} 
              setTranscript={setTranscript} 
            />
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <SummaryGenerator 
              transcript={transcript}
              summary={summary}
              setSummary={setSummary}
            />
          </motion.div>
          
          <motion.div variants={itemVariants}>
            <EmailSharer summary={summary} />
          </motion.div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer 
        className="text-center py-8 text-white/80 relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        <div className="backdrop-blur-sm bg-white/10 rounded-full px-6 py-3 mx-auto w-fit border border-white/20">
          <p className="flex items-center justify-center space-x-2 text-sm">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-400" />
            <span>By Ashwin Patel</span>
          </p>
        </div>
      </motion.footer>
    </div>
  )
}