'use client'

import { useState, type FormEvent } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { company } from '@/lib/company'

const inputClass =
  'w-full border border-input bg-transparent px-4 py-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors'

export function LeadForm() {
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') ?? '').trim()
    const phone = String(form.get('phone') ?? '').trim()

    if (!name || name.length < 2) {
      setError('Пожалуйста, укажите имя.')
      return
    }
    if (!phone || phone.replace(/\D/g, '').length < 10) {
      setError('Пожалуйста, укажите корректный номер телефона.')
      return
    }

    const subject = encodeURIComponent(`Заявка с сайта NORDHALL: ${name}`)
    const body = encodeURIComponent(
      Array.from(form.entries())
        .map(([key, value]) => `${key}: ${value}`)
        .join('\n'),
    )
    window.location.href = `${company.emailHref}?subject=${subject}&body=${body}`
    setError('')
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-4 border border-primary/40 bg-card px-8 py-16 text-center">
        <CheckCircle2 className="size-10 text-primary" aria-hidden="true" />
        <h3 className="font-serif text-3xl">Почтовое приложение открыто</h3>
        <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
          Проверьте данные и отправьте письмо — мы свяжемся с вами в течение рабочего дня.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="lead-name" className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Имя
          </label>
          <input id="lead-name" name="name" required autoComplete="name" placeholder="Как к вам обращаться" className={inputClass} />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="lead-phone" className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Телефон
          </label>
          <input id="lead-phone" name="phone" type="tel" required autoComplete="tel" placeholder="+7 ___ ___-__-__" className={inputClass} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="lead-messenger" className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Удобный мессенджер
          </label>
          <select id="lead-messenger" name="messenger" className={inputClass} defaultValue="telegram">
            <option value="telegram">Telegram</option>
            <option value="whatsapp">WhatsApp</option>
            <option value="phone">Телефонный звонок</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="lead-plot" className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Где находится участок
          </label>
          <input id="lead-plot" name="plotLocation" placeholder="Направление, посёлок или «участка ещё нет»" className={inputClass} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="lead-area" className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Примерная площадь дома
          </label>
          <select id="lead-area" name="area" className={inputClass} defaultValue="">
            <option value="" disabled>Выберите диапазон</option>
            <option value="300-500">300–500 м²</option>
            <option value="500-800">500–800 м²</option>
            <option value="800+">Более 800 м²</option>
            <option value="unknown">Пока не знаю</option>
          </select>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="lead-budget" className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
            Примерный бюджет
          </label>
          <select id="lead-budget" name="budget" className={inputClass} defaultValue="">
            <option value="" disabled>Выберите диапазон</option>
            <option value="80-150">80–150 млн ₽</option>
            <option value="150-300">150–300 млн ₽</option>
            <option value="300+">Более 300 млн ₽</option>
            <option value="discuss">Обсудим лично</option>
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="lead-comment" className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Комментарий
        </label>
        <textarea
          id="lead-comment"
          name="comment"
          rows={4}
          placeholder="Расскажите о задаче: этап, пожелания к архитектуре, сроки"
          className={inputClass}
        />
      </div>

      {error && (
        <p role="alert" className="text-sm text-destructive">{error}</p>
      )}

      <button
        type="submit"
        className="mt-2 bg-primary px-8 py-4 text-sm uppercase tracking-[0.2em] text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        Обсудить проект дома
      </button>
      <p className="text-xs leading-relaxed text-muted-foreground">
        Нажимая кнопку, вы соглашаетесь с обработкой персональных данных. Мы не передаём контакты третьим лицам.
      </p>
    </form>
  )
}
