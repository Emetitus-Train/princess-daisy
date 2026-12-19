import type { ReactNode } from 'react'

export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: 'radial-gradient(60% 120% at 85% 0%, rgba(124,26,168,0.55), transparent 70%)' }}
      />
      <div className="container-x relative py-12 sm:py-16">
        <h1 className="gold-text max-w-3xl text-4xl font-extrabold leading-tight sm:text-6xl">{title}</h1>
        {children && <div className="mt-4 max-w-2xl text-lg leading-relaxed text-white/75">{children}</div>}
      </div>
    </section>
  )
}
