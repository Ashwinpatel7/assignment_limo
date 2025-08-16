'use client'

import { motion } from 'framer-motion'
import { FileText, Users, Clock, Target } from 'lucide-react'

interface PromptTemplatesProps {
  setPrompt: (prompt: string) => void
}

const templates = [
  {
    icon: <Target className="w-5 h-5" />,
    title: "Executive Summary",
    prompt: "Analyze this meeting transcript and create a clean, consolidated summary with NO duplicates. Format as plain text only:\n\nKEY DECISIONS:\n• Decision 1\n• Decision 2\n\nACTION ITEMS:\n• Person Name: Task description with timeline\n• Person Name: Task description with timeline\n\nNEXT STEPS:\n• Clear next step with date\n\nIMPORTANT RULES:\n- Use ONLY bullet points (•) and plain text\n- NO asterisks (*), NO markdown formatting, NO bold text\n- Use CAPITAL LETTERS for section headers\n- Merge duplicate tasks into single clear items"
  },
  {
    icon: <Users className="w-5 h-5" />,
    title: "Action Items Only",
    prompt: "Extract ONLY action items from this transcript. Consolidate duplicate tasks per person:\n\nACTION ITEMS:\n• Person Name: One clear task with deadline\n• Person Name: One clear task with deadline\n\nDEADLINES:\n• Date: What is due\n\nRules: Use ONLY bullet points (•), NO asterisks (*), NO markdown formatting, merge similar tasks."
  },
  {
    icon: <Clock className="w-5 h-5" />,
    title: "Meeting Minutes",
    prompt: "Create formal meeting minutes with consolidated information:\n\nATTENDEES: List of attendees\nDATE: Meeting date\nKEY DISCUSSIONS: Main topics discussed\nDECISIONS MADE: Clear decisions\nACTION ITEMS: Person - Task - Deadline\nNEXT MEETING: Date and time\n\nRules: Use ONLY plain text, NO asterisks (*), NO markdown formatting, ensure no duplicate action items per person."
  },
  {
    icon: <FileText className="w-5 h-5" />,
    title: "Custom Prompt",
    prompt: ""
  }
]

export default function PromptTemplates({ setPrompt }: PromptTemplatesProps) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
      {templates.map((template, index) => (
        <motion.button
          key={index}
          onClick={() => setPrompt(template.prompt)}
          className="p-3 bg-white/10 border border-white/20 rounded-lg text-white hover:bg-white/20 transition-all duration-200 text-left"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="flex items-center space-x-2 mb-1">
            {template.icon}
            <span className="text-sm font-medium">{template.title}</span>
          </div>
        </motion.button>
      ))}
    </div>
  )
}