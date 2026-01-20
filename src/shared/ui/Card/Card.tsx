import type { ReactNode } from 'react'
import './Card.css'

type CardProps = {
  title?: string
  className?: string
  children: ReactNode
}

export const Card = ({ title, className, children }: CardProps) => {
  return (
    <section className={className ? `card ${className}` : 'card'}>
      {title ? <div className="card__title">{title}</div> : null}
      {children}
    </section>
  )
}
