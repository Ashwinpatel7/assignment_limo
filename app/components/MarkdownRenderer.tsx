'use client'

interface MarkdownRendererProps {
  content: string
}

export default function MarkdownRenderer({ content }: MarkdownRendererProps) {
  const renderMarkdown = (text: string) => {
    // Convert **text** to bold
    let rendered = text.replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-gray-900">$1</strong>')
    
    // Convert *text* to bullet points
    rendered = rendered.replace(/^\* (.+)$/gm, '<div class="flex items-start space-x-2 mb-2"><span class="text-blue-600 font-bold">•</span><span>$1</span></div>')
    
    // Convert line breaks
    rendered = rendered.replace(/\n/g, '<br />')
    
    return rendered
  }

  return (
    <div 
      className="prose prose-gray max-w-none text-gray-700 leading-relaxed"
      dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }}
    />
  )
}