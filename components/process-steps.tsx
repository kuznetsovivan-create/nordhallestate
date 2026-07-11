import { Reveal } from '@/components/reveal'

export const processSteps = [
  {
    number: '01',
    title: 'Знакомство и участок',
    duration: '1–2 недели',
    description:
      'Встречаемся, слушаем, смотрим участок. Анализируем рельеф, инсоляцию, виды, коммуникации и ограничения. Формулируем задачу и бюджетный ориентир.',
  },
  {
    number: '02',
    title: 'Архитектурная концепция',
    duration: '4–6 недель',
    description:
      'Разрабатываем объёмную концепцию: посадка дома, сценарии жизни, фасады, материалы. Показываем визуализации и макет — вы видите дом до начала проектирования.',
  },
  {
    number: '03',
    title: 'Рабочий проект и инженерия',
    duration: '3–4 месяца',
    description:
      'Полный комплект рабочей документации: конструктив, инженерные системы, автоматизация, спецификации. Фиксируем смету и график до выхода на площадку.',
  },
  {
    number: '04',
    title: 'Строительство',
    duration: '12–18 месяцев',
    description:
      'Собственные строительные команды, еженедельные отчёты с фото и видео, открытая смета. Технический и авторский надзор — на каждом этапе.',
  },
  {
    number: '05',
    title: 'Интерьер и ландшафт',
    duration: 'параллельно стройке',
    description:
      'Интерьер и ландшафт проектируются вместе с домом и реализуются параллельно, чтобы вы въехали в законченную резиденцию, а не на объект с «доделками».',
  },
  {
    number: '06',
    title: 'Передача дома и сервис',
    duration: 'после сдачи',
    description:
      'Передаём дом с полной документацией и обучением инженерным системам. Год постгарантийного сопровождения и сервисная поддержка после него.',
  },
] as const

export function ProcessSteps() {
  return (
    <div className="grid gap-px bg-border md:grid-cols-2 lg:grid-cols-3">
      {processSteps.map((step, i) => (
        <Reveal key={step.number} delay={i * 0.08} className="bg-background">
          <div className="flex h-full flex-col gap-5 p-8 lg:p-10">
            <div className="flex items-baseline justify-between">
              <span className="font-serif text-5xl text-primary/60">{step.number}</span>
              <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{step.duration}</span>
            </div>
            <h3 className="font-serif text-2xl">{step.title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground text-pretty">{step.description}</p>
          </div>
        </Reveal>
      ))}
    </div>
  )
}
