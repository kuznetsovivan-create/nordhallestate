import Link from 'next/link'
import { navigation, company } from '@/lib/company'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-between">
          <div className="max-w-sm">
            <Link href="/" className="flex items-baseline gap-2">
              <span className="font-serif text-2xl font-medium tracking-[0.18em]">NORDHALL</span>
              <span className="text-[10px] uppercase tracking-[0.35em] text-primary">Estate</span>
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground text-pretty">
              {company.description}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <div>
              <h3 className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Разделы</h3>
              <ul className="mt-5 flex flex-col gap-3">
                {navigation.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-sm text-foreground/80 transition-colors hover:text-primary">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Контакты</h3>
              <ul className="mt-5 flex flex-col gap-3 text-sm text-foreground/80">
                <li>
                  <a href={company.phoneHref} className="transition-colors hover:text-primary">{company.phone}</a>
                </li>
                <li>
                  <a href={company.emailHref} className="transition-colors hover:text-primary">{company.email}</a>
                </li>
                <li>
                  <a href={company.telegramHref} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-primary">
                    Telegram {company.telegram}
                  </a>
                </li>
                <li>
                  <a href={company.whatsappHref} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-primary">
                    WhatsApp {company.whatsapp}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Офис</h3>
              <p className="mt-5 text-sm leading-relaxed text-foreground/80">{company.address}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Работаем: Москва и Подмосковье
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>{'© '}{new Date().getFullYear()}{' NORDHALL Estate. Все права защищены.'}</p>
          <p>Проектирование и строительство премиальных резиденций</p>
        </div>
      </div>
    </footer>
  )
}
