'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FileUp, Clipboard, CheckCircle, X } from 'lucide-react'
import toast from 'react-hot-toast'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'

interface TranscriptUploadProps {
  transcript: string
  setTranscript: (transcript: string) => void
}

export default function TranscriptUpload({ transcript, setTranscript }: TranscriptUploadProps) {
  const [dragActive, setDragActive] = useState(false)

  const handleFileUpload = (file: File) => {
    if (file.type !== 'text/plain') {
      toast.error('Please upload a .txt file')
      return
    }
    
    const reader = new FileReader()
    reader.onload = (e) => {
      const text = e.target?.result as string
      setTranscript(text)
      toast.success('Transcript uploaded successfully!')
    }
    reader.readAsText(file)
  }

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    const files = e.dataTransfer.files
    if (files && files[0]) {
      handleFileUpload(files[0])
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl">
            <FileUp className="w-6 h-6 text-white" />
          </div>
          <span>Upload Transcript</span>
        </CardTitle>
        <CardDescription>
          Upload a .txt file or paste your meeting transcript below
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {!transcript ? (
          <div className="space-y-4">
            <motion.div
              className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-200 ${
                dragActive 
                  ? 'border-blue-500 bg-blue-50' 
                  : 'border-gray-300 hover:border-gray-400'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <input
                type="file"
                accept=".txt"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) handleFileUpload(file)
                }}
                className="hidden"
                id="file-upload"
              />
              
              <FileUp className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <label
                htmlFor="file-upload"
                className="cursor-pointer text-blue-600 font-medium hover:text-blue-700 text-lg"
              >
                Click to upload .txt file
              </label>
              <p className="text-gray-600 mt-2">or drag and drop here</p>
            </motion.div>
            
            <div className="text-center">
              <p className="text-sm text-gray-500 mb-2">Want to try it out?</p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  fetch('/sample-transcript.txt')
                    .then(response => response.text())
                    .then(text => {
                      setTranscript(text)
                      toast.success('Sample transcript loaded!')
                    })
                    .catch(() => toast.error('Failed to load sample'))
                }}
              >
                Load Sample Transcript
              </Button>
            </div>
          </div>
        ) : (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-emerald-600" />
                <span className="text-emerald-800 font-medium">File uploaded successfully</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setTranscript('')}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Clipboard className="w-5 h-5 text-gray-600" />
            <label className="text-lg text-gray-600 font-medium">
              Or paste your transcript:
            </label>
          </div>
          
          <Textarea
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            placeholder="Paste your meeting transcript here..."
            className="min-h-[120px]"
          />
          
          {transcript && (
            <p className="text-sm text-gray-500">
              {transcript.length} characters • {Math.ceil(transcript.length / 1000)}k words approx.
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}