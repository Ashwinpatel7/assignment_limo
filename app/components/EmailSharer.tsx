'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Mail, Users, Loader2, CheckCircle, AlertCircle } from 'lucide-react'
import toast from 'react-hot-toast'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

interface EmailSharerProps {
  summary: string
}

export default function EmailSharer({ summary }: EmailSharerProps) {
  const [emails, setEmails] = useState('')
  const [subject, setSubject] = useState('Meeting Summary - IntelliSummarize')
  const [sending, setSending] = useState(false)

  const validateEmails = (emailString: string) => {
    const emailList = emailString.split(',').map(email => email.trim()).filter(email => email)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const validEmails = emailList.filter(email => emailRegex.test(email))
    const invalidEmails = emailList.filter(email => !emailRegex.test(email))
    
    return { validEmails, invalidEmails, emailList }
  }

  const sendEmail = async () => {
    if (!summary.trim()) {
      toast.error('Please generate a summary first')
      return
    }
    
    if (!emails.trim()) {
      toast.error('Please enter recipient email addresses')
      return
    }

    const { validEmails, invalidEmails } = validateEmails(emails)
    
    if (invalidEmails.length > 0) {
      toast.error(`Invalid email format: ${invalidEmails.join(', ')}`)
      return
    }

    setSending(true)

    try {
      const emailjs = (await import('@emailjs/browser')).default
      
      for (const email of validEmails) {
        await emailjs.send(
          'service_w3ryrzw',
          'template_kwkseae',
          {
            email: email,
            subject: subject,
            message: summary
          },
          'O9qlsYHSVRMWUsIvv'
        )
      }

      toast.success(`🎉 Summary sent to ${validEmails.length} recipient(s)!`)
      setEmails('')
    } catch (error) {
      console.error('Error:', error)
      toast.error('Failed to send email. Please try again.')
    } finally {
      setSending(false)
    }
  }

  const { validEmails, invalidEmails } = validateEmails(emails)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl">
            <Send className="w-6 h-6 text-white" />
          </div>
          <span>Share Summary</span>
        </CardTitle>
        <CardDescription>
          Send your summary via email to team members
        </CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Users className="w-5 h-5 text-gray-600" />
            <label className="text-lg text-gray-600 font-medium">
              Recipient Email Addresses:
            </label>
          </div>
          
          <div className="space-y-2">
            <Input
              type="text"
              value={emails}
              onChange={(e) => setEmails(e.target.value)}
              placeholder="john@company.com, sarah@company.com, team@company.com"
            />
            
            <div className="flex items-center justify-between text-sm">
              <p className="text-gray-500">
                Separate multiple emails with commas
              </p>
              
              <AnimatePresence>
                {emails && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex items-center space-x-4"
                  >
                    {validEmails.length > 0 && (
                      <div className="flex items-center space-x-1 text-emerald-600">
                        <CheckCircle className="w-4 h-4" />
                        <span>{validEmails.length} valid</span>
                      </div>
                    )}
                    {invalidEmails.length > 0 && (
                      <div className="flex items-center space-x-1 text-red-500">
                        <AlertCircle className="w-4 h-4" />
                        <span>{invalidEmails.length} invalid</span>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Mail className="w-5 h-5 text-gray-600" />
            <label className="text-lg text-gray-600 font-medium">
              Email Subject:
            </label>
          </div>
          <Input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
          />
        </div>

        <AnimatePresence>
          {summary && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-gray-50 rounded-xl p-4 border border-gray-200"
            >
              <h4 className="font-medium mb-2 flex items-center space-x-2 text-gray-700">
                <Mail className="w-4 h-4" />
                <span>Email Preview:</span>
              </h4>
              <div className="text-sm text-gray-600 space-y-1">
                <p><strong>Subject:</strong> {subject}</p>
                <p><strong>Content:</strong> {summary.substring(0, 150)}...</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <Button
          onClick={sendEmail}
          disabled={sending || !summary.trim() || validEmails.length === 0}
          variant="success"
          size="lg"
          className="w-full"
        >
          {sending ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin mr-2" />
              Sending Email...
            </>
          ) : (
            <>
              <Send className="w-5 h-5 mr-2" />
              Send Summary via Email
              {validEmails.length > 0 && (
                <span className="ml-2 bg-white/20 px-2 py-1 rounded-full text-xs">
                  {validEmails.length}
                </span>
              )}
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}