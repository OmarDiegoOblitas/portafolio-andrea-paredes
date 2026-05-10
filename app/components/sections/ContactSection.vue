<script setup lang="ts">
import emailjs from '@emailjs/browser'
import { Send } from 'lucide-vue-next'

const { form, reset } = useContactForm()
const config = useRuntimeConfig()

const pending = ref(false)
const sent = ref(false)
const error = ref('')

const submitForm = async () => {
  pending.value = true
  sent.value = false
  error.value = ''

  try {
    const serviceId = config.public.emailjsServiceId
    const templateId = config.public.emailjsTemplateId
    const publicKey = config.public.emailjsPublicKey

    if (!serviceId || !templateId || !publicKey) {
      throw new Error('Configura EmailJS: SERVICE_ID, TEMPLATE_ID y PUBLIC_KEY.')
    }

    await emailjs.send(
      serviceId,
      templateId,
      {
        from_name: form.name,
        from_email: form.email,
        subject: form.subject,
        message: form.message,
      },
      {
        publicKey,
      },
    )

    sent.value = true
    reset()
  } catch (submitError) {
    error.value = submitError instanceof Error ? submitError.message : 'No se pudo enviar el mensaje.'
  } finally {
    pending.value = false
  }
}
</script>

<template>
  <section id="contacto" class="section">
    <div class="container container--md">
      <AppSectionTitle eyebrow="Colaboracion" title="Conversemos sobre tu proyecto" />

      <AppCard>
        <form class="contact-form" @submit.prevent="submitForm">
          <label>
            Nombre
            <input v-model="form.name" required type="text" autocomplete="name">
          </label>
          <label>
            Correo
            <input v-model="form.email" required type="email" autocomplete="email">
          </label>
          <label>
            Asunto
            <input v-model="form.subject" required type="text">
          </label>
          <label>
            Mensaje
            <textarea v-model="form.message" required rows="5" />
          </label>

          <AppButton :block="true">
            <span v-if="pending">Enviando...</span>
            <span v-else class="btn-content" style="display: inline-flex; align-items: center; gap: 4px;">
              Enviar mensaje
              <Send :size="16" class="btn-icon" />
            </span>
          </AppButton>

          <p v-if="sent" class="contact-form__ok">Mensaje enviado correctamente.</p>
          <p v-if="error" class="contact-form__error">{{ error }}</p>
        </form>
      </AppCard>
    </div>
  </section>
</template>

<style scoped>
.contact-form {
  display: grid;
  gap: var(--space-sm);
}

label {
  display: grid;
  gap: var(--space-2xs);
  color: var(--clr-text);
  font-weight: 600;
}

input,
textarea {
  width: 100%;
  border: 1px solid var(--clr-border);
  border-radius: var(--radius-md);
  background: var(--clr-surface);
  color: var(--clr-text);
  padding: var(--space-sm);
  min-height: 44px;
}

textarea {
  min-height: 132px;
  resize: vertical;
}

.contact-form__ok {
  color: hsl(133 72% 32%);
}

.contact-form__error {
  color: hsl(358 74% 46%);
}
</style>
