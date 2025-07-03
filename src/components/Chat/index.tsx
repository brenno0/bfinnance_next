'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '../ui/button'

type Question = {
  id: number
  text: string
  options?: string[]
  multiple?: boolean
}

interface IChatBotProps {
    questions: Question[];
    saveAnswers:(questionId:number, selectedOptionIds:string[]) => any;
}

export default function ChatBot({ questions, saveAnswers, ...props }: Readonly<IChatBotProps>) {
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<{ [key: number]: string[] }>({})

  const handleOptionClick = (
    option: string,
    questionId: number,
    multiple: boolean = false
  ) => {
    const prevAnswers = answers[questionId] || []
  
    if (multiple) {
      const updated = prevAnswers.includes(option)
        ? prevAnswers.filter(o => o !== option)
        : [...prevAnswers, option]
      setAnswers(prev => ({ ...prev, [questionId]: updated }))
    } else {
      setAnswers(prev => ({ ...prev, [questionId]: [option] }))
      if (questionId === questions[current].id) {
        setTimeout(() => setCurrent(c => c + 1), 500)
      }
    }
  }
  

  const nextStep = async (questionId: number) => {
    const selectedAnswers = answers[questionId]
    
    try {
      const result = await saveAnswers(
        questionId,
        selectedAnswers,
      )
  
      if (result) {
        setCurrent(c => c + 1)
      } else {
        console.warn('Resposta não salva. Permanecendo na pergunta atual.')
      }
    } catch (error) {
      console.error('Erro ao salvar respostas:', error)
    }
  }
  

  return (
    <div className="w-full mx-auto p-4 rounded-2xl shadow-md space-y-4">
      {questions.slice(0, current + 1).map((question, index) => (
        <motion.div
          key={question.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="text-left"
        >
          <p className="font-semibold text-gray-800">{question.text}</p>

          <div className="mt-2 flex flex-wrap gap-2">
            {question.options?.map(option => (
              <Button
                key={option}
                onClick={() => handleOptionClick(option, question.id, question.multiple)}
                className={`px-4 py-2 rounded-full border border-primary-200 text-sm ${
                  answers[question.id]?.includes(option)
                    ? 'bg-primary-500 text-white'
                    : 'bg-primary-100 text-gray-800 hover:bg-gray-200'
                }`}
              >
                {option}
              </Button>
            ))}
          </div>

          {index === current && (
            <Button
              className="mt-3 bg-primary-600 text-white px-4 py-2 rounded-xl"
              onClick={() => nextStep(question.id)}
              disabled={
                !answers[question.id]?.length ||
                !questions.slice(0, current + 1).every(q => answers[q.id]?.length)
              }
            >
              Continuar
            </Button>
          )}

        </motion.div>
      ))}
    </div>
  )
}
