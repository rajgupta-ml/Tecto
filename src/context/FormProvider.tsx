"use client"
import React from 'react'
import Form from '../components/common/Form'

type FormModalContextValue = {
  openForm: () => void
  closeForm: () => void
}

const FormModalContext = React.createContext<FormModalContextValue | undefined>(undefined)

export const FormProvider = ({ children }: { children: React.ReactNode }) => {
  const [open, setOpen] = React.useState(false)

  const openForm = React.useCallback(() => setOpen(true), [])
  const closeForm = React.useCallback(() => setOpen(false), [])

  return (
    <FormModalContext.Provider value={{ openForm, closeForm }}>
      {children}
      <Form open={open} onClose={closeForm} />
    </FormModalContext.Provider>
  )
}

export const useFormModal = () => {
  const ctx = React.useContext(FormModalContext)
  if (!ctx) throw new Error('useFormModal must be used within FormProvider')
  return ctx
} 