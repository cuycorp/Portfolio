# Decide how the contact form sends messages

Status: ready-for-human

Blocked by: 10 (Contact section, without the form), and Francesca's choice below. Does not block going live (11).

Spec: `.scratch/portfolio/spec.md`, "Contact" section.

## Question

GitHub Pages cannot receive a form. How should a visitor's message reach Francesca?

| Option | Visitor's experience | Cost to Francesca |
|---|---|---|
| **Form service**, such as Formspree (suggested) | Stays on the page, sees a confirmation | An account; messages pass through that company |
| **Email app** | Send opens their own email app with the message filled in | No account; fails for visitors without an email app set up |

## Done when

- Francesca has chosen, and the spec's Contact section says which.
- The form delivers a real test message.
- Required fields, success and failure behave as the spec describes, in both languages. If the email app is chosen, first remove the sending, sent and failed states from the spec, since the site cannot know what happened.

Until this is decided, the rest of the Contact section can be built without the form.

## Comments

**2026-12-12, built.** Francesca chose Formspree: https://formspree.io/f/mjyryqkq. The form is on the Contact page (`app/components/ContactForm.tsx`), with sending, sent and failed states in both languages. Tests fake the service and never send a real message.

**2026-12-12, done.** Francesca tried the form herself and it works. The Free plan takes 50 messages a month.
