import { reactive } from 'vue'
import type { ContactForm } from '../types/portfolio'

export const useContactForm = () => {
  const form = reactive<ContactForm>({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const reset = () => {
    form.name = ''
    form.email = ''
    form.subject = ''
    form.message = ''
  }

  return {
    form,
    reset,
  }
}
