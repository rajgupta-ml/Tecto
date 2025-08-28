"use client"
import React from 'react'
import {motion} from "motion/react"
type FormModalProps = {
  open: boolean
  onClose: () => void
}

const Form: React.FC<FormModalProps> = ({ open, onClose }) => {
  const formRef = React.useRef<HTMLFormElement | null>(null)
  const [submitting, setSubmitting] = React.useState(false)
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!open) return
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  if (!open) return null

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    const form = formRef.current
    if (!form) return

    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }

    const data = Object.fromEntries(new FormData(form).entries())

    try {
      setSubmitting(true)
      await new Promise((res) => setTimeout(res, 800))
      console.log('Form submitted', data)
      onClose()
    } catch (err) {
      console.error(err)
      setError('Something went wrong. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <motion.div
    initial = {{
      opacity : 0
    }} 
    animate = {{
      opacity : 1
    }}
    exit={{ 
      opacity : 0
    }}
    transition={{
      duration : 0.3
    }}
    className='fixed inset-0 z-50 flex items-center justify-center' onMouseDown={handleBackdropClick}>
      <div className='absolute inset-0 bg-black/60 backdrop-blur-sm'></div>
      <div className='relative w-full max-w-md mx-4 rounded-2xl border border-zinc-800 bg-zinc-900 p-5 shadow-2xl'>
        <div className='flex items-center justify-between mb-3'>
          <h3 className='text-lg font-semibold'>Request Early Access</h3>
          <button onClick={onClose} aria-label='Close' className='rounded-md p-1 hover:bg-white/5'>✕</button>
        </div>
        <form ref={formRef} onSubmit={handleSubmit} className='flex flex-col gap-3'>
          <div className='flex flex-col gap-1'>
            <label htmlFor='fullName' className='text-sm text-secondary'>Full Name</label>
            <input id='fullName' name='fullName' required placeholder='Jane Doe' className='w-full rounded-lg border border-zinc-800 bg-transparent p-2 outline-none focus:border-primary' />
          </div>
          <div className='flex flex-col gap-1'>
            <label htmlFor='email' className='text-sm text-secondary'>Email</label>
            <input id='email' name='email' type='email' required placeholder='jane@company.com' className='w-full rounded-lg border border-zinc-800 bg-transparent p-2 outline-none focus:border-primary' />
          </div>
          <div className='flex flex-col gap-1'>
            <label htmlFor='companyName' className='text-sm text-secondary'>Company Name</label>
            <input id='companyName' name='companyName' required placeholder='Acme Inc.' className='w-full rounded-lg border border-zinc-800 bg-transparent p-2 outline-none focus:border-primary' />
          </div>
          <div className='flex flex-col gap-1'>
            <label htmlFor='jobTitle' className='text-sm text-secondary'>Job Title</label>
            <input id='jobTitle' name='jobTitle' required placeholder='Head of AI' className='w-full rounded-lg border border-zinc-800 bg-transparent p-2 outline-none focus:border-primary' />
          </div>
          <div className='flex flex-col gap-1'>
            <label htmlFor='companyWebsite' className='text-sm text-secondary'>Company Website</label>
            <input id='companyWebsite' name='companyWebsite' type='url' required placeholder='https://acme.com' className='w-full rounded-lg border border-zinc-800 bg-transparent p-2 outline-none focus:border-primary' />
          </div>

          {error && <p className='text-sm text-red-400'>{error}</p>}

          <button type='submit' disabled={submitting} className='mt-2 bg-primary text-black rounded-lg p-2 shadow-[inset_0px_-4px_4px_rgba(0,0,0,0.25),0px_10px_10px_rgba(16,16,16,1)] disabled:opacity-60'>
            {submitting ? 'Submitting…' : 'Request Access'}
          </button>
        </form>
      </div>
    </motion.div>
  )
}

export default Form