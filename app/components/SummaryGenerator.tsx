'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Edit3, Loader2, Eye, Copy, Check } from 'lucide-react'
import toast from 'react-hot-toast'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import PromptTemplates from './PromptTemplates'
import MarkdownRenderer from './MarkdownRenderer'

interface SummaryGeneratorProps {
  transcript: string
  summary: string
  setSummary: (summary: string) => void
}

export default function SummaryGenerator({ transcript, summary, setSummary }: SummaryGeneratorProps) {
  const [prompt, setPrompt] = useState('Analyze this meeting transcript and create a clean, consolidated summary with NO duplicates. Group similar tasks by person. Format as plain text only:\n\nKEY DECISIONS:\n• Decision 1\n• Decision 2\n\nACTION ITEMS:\n• Person Name: Task description with timeline\n• Person Name: Task description with timeline\n\nNEXT STEPS:\n• Clear next step with date\n\nIMPORTANT RULES:\n- Use ONLY bullet points (•) and plain text\n- NO asterisks (*), NO markdown formatting, NO **bold** text\n- Use CAPITAL LETTERS for section headers\n- Merge duplicate tasks into single clear items\n- Keep it simple and readable')
  const [loading, setLoading] = useState(false)
  const [previewMode, setPreviewMode] = useState(false)
  const [copied, setCopied] = useState(false)

  const generateSummary = async () => {
    if (!transcript.trim()) {
      toast.error('Please upload or paste a transcript first')
      return
    }

    setLoading(true)
    
    try {
      const response = await fetch('/api/summarize', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          transcript,
          prompt
        })
      })

      if (!response.ok) {
        throw new Error('Failed to generate summary')
      }

      const data = await response.json()
      setSummary(data.summary)
      setPreviewMode(true)
      toast.success('Summary generated successfully!')
    } catch (error) {
      console.error('Error:', error)
      toast.error('Failed to generate summary. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(summary)
      setCopied(true)
      toast.success('Copied to clipboard!')
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      toast.error('Failed to copy to clipboard')
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <span>Generate Summary</span>
        </CardTitle>
        <CardDescription>
          Customize your prompt and generate an AI-powered summary
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <label className="text-lg text-gray-600 font-medium">
            Choose a template or customize your prompt:
          </label>
          <PromptTemplates setPrompt={setPrompt} />
          <Textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Enter your custom prompt..."
            className="min-h-[100px]"
          />
        </div>

        <Button
          onClick={generateSummary}
          disabled={loading || !transcript.trim()}
          size="lg"
          className="w-full"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin mr-2" />
              <span>Generating Summary...</span>
              <div className="ml-2 shimmer w-16 h-4 rounded"></div>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 mr-2" />
              Generate AI Summary
            </>
          )}
        </Button>

        <AnimatePresence>
          {summary && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Edit3 className="w-5 h-5 text-gray-600" />
                  <label className="text-lg text-gray-600 font-medium">
                    Generated Summary:
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={copyToClipboard}
                  >
                    {copied ? <Check className="w-4 h-4 mr-1" /> : <Copy className="w-4 h-4 mr-1" />}
                    {copied ? 'Copied!' : 'Copy'}
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setPreviewMode(!previewMode)}
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    {previewMode ? 'Edit' : 'Preview'}
                  </Button>
                </div>
              </div>
              
              <AnimatePresence mode="wait">
                {previewMode ? (
                  <motion.div
                    key="preview"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="min-h-[200px] p-4 bg-gray-50 border border-gray-200 rounded-xl"
                  >
                    <MarkdownRenderer content={summary} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="edit"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                  >
                    <Textarea
                      value={summary}
                      onChange={(e) => setSummary(e.target.value)}
                      className="min-h-[200px]"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
              
              <p className="text-sm text-gray-500">
                {summary.length} characters • {previewMode ? 'Formatted view' : 'Edit mode - feel free to modify before sharing'}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
    </Card>
  )
}