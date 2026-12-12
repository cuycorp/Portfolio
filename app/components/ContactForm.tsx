import { useState } from 'react'
import { CONTACT } from '../content/contact'
import { useLang } from '../i18n'

const LABELS = {
  en: {
    name: 'Your name',
    email: 'Your email',
    message: 'Your message',
    send: 'Send',
    sending: 'Sending…',
    sent: 'Thank you! Your message is on its way to me, and I’ll reply by email.',
    failed: 'Your message could not be sent. What you wrote is still here: try again, or',
    instead: 'send me an email',
  },
  fr: {
    name: 'Votre nom',
    email: 'Votre e-mail',
    message: 'Votre message',
    send: 'Envoyer',
    sending: 'Envoi en cours…',
    sent: 'Merci ! Votre message est en route, je vous répondrai par e-mail.',
    failed: 'Votre message n’a pas pu être envoyé. Votre texte est toujours là : réessayez, ou',
    instead: 'écrivez-moi par e-mail',
  },
} as const

/** Longer than this without an answer from the form service counts as a failure. */
const PATIENCE_MS = 20_000

const FIELD = 'mt-2 block w-full border border-muted/40 bg-surface px-4 py-3 text-ink'

/**
 * Writes to Francesca through Formspree, which forwards each message to her by email: the
 * site itself is only files, and cannot receive one. A failure keeps what the visitor
 * wrote and offers the email link. Before the page's script runs, the browser sends the
 * form by itself, and Formspree answers with its own page.
 */
export function ContactForm() {
  const t = LABELS[useLang()]
  const [state, setState] = useState<'writing' | 'sending' | 'sent' | 'failed'>('writing')

  const send = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (state === 'sending') return
    const form = event.currentTarget
    setState('sending')
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }, // an answer to read, rather than a page to show
        signal: AbortSignal.timeout(PATIENCE_MS),
      })
      if (!response.ok) throw new Error(`Formspree answered ${response.status}`)
      form.reset()
      setState('sent')
    } catch {
      setState('failed')
    }
  }

  return (
    <form action={CONTACT.form} method="post" onSubmit={send} className="grid gap-6 text-[1.05rem]">
      <label className="text-muted">
        {t.name}
        <input name="name" autoComplete="name" required className={FIELD} />
      </label>
      <label className="text-muted">
        {t.email}
        <input name="email" type="email" autoComplete="email" required className={FIELD} />
      </label>
      <label className="text-muted">
        {t.message}
        <textarea name="message" rows={6} required className={FIELD} />
      </label>
      {/* A decoy no person sees. Formspree drops any message that fills it in: spam bots do. */}
      <input name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <button
        aria-disabled={state === 'sending'}
        className="cursor-pointer bg-signal px-6 py-4 font-semibold text-page hover:bg-ink aria-disabled:cursor-progress aria-disabled:opacity-60"
      >
        {state === 'sending' ? t.sending : t.send}
      </button>
      <p role="status" className="min-h-[3em] text-pretty">
        {state === 'sent' && t.sent}
        {state === 'failed' && (
          <>
            {t.failed}{' '}
            <a href={`mailto:${CONTACT.email}`} className="underline decoration-2 underline-offset-[0.3em]">
              {t.instead}
            </a>
            .
          </>
        )}
      </p>
    </form>
  )
}
