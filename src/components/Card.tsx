import type { HTMLAttributes, ReactNode } from 'react'
import styles from './Card.module.css'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  padding?: 'sm' | 'md' | 'lg'
  elevated?: boolean
}

export function Card({
  children,
  padding = 'md',
  elevated = true,
  className = '',
  ...rest
}: CardProps) {
  const classes = [
    styles.card,
    styles[`padding${padding[0].toUpperCase()}${padding.slice(1)}`],
    elevated ? styles.elevated : styles.flat,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  )
}
