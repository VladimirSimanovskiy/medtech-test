import type { ReactNode } from 'react'
import { cn } from '@/shared/lib/cn'
import './Card.css'

type CardProps = {
  title?: string
  className?: string
  children: ReactNode
}

export const Card = ({ title, className, children }: CardProps) => {
  return (
    <section className={cn('card', className)}>
      {title ? <div className="card__title">{title}</div> : null}
      {children}
    </section>
  )
}
