'use server'

export type LeadState = {
  status: 'idle' | 'success' | 'error'
  message?: string
}

export async function submitLead(_prev: LeadState, formData: FormData): Promise<LeadState> {
  const name = String(formData.get('name') ?? '').trim()
  const phone = String(formData.get('phone') ?? '').trim()

  if (!name || name.length < 2) {
    return { status: 'error', message: 'Пожалуйста, укажите имя.' }
  }
  if (!phone || phone.replace(/\D/g, '').length < 10) {
    return { status: 'error', message: 'Пожалуйста, укажите корректный номер телефона.' }
  }

  const lead = {
    name,
    phone,
    messenger: String(formData.get('messenger') ?? ''),
    plotLocation: String(formData.get('plotLocation') ?? '').trim(),
    area: String(formData.get('area') ?? ''),
    budget: String(formData.get('budget') ?? ''),
    comment: String(formData.get('comment') ?? '').trim(),
    createdAt: new Date().toISOString(),
  }

  // Здесь подключается CRM / почта / Telegram-бот. Пока — лог на сервере.
  console.log('[NORDHALL] Новая заявка:', JSON.stringify(lead, null, 2))

  return {
    status: 'success',
    message: 'Спасибо. Мы свяжемся с вами в течение рабочего дня.',
  }
}
