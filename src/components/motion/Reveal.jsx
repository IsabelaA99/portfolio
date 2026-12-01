import { m } from 'framer-motion'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const EASE = [0.22, 1, 0.36, 1]

/**
 * Entrada suave (sobe e aparece) quando o elemento entra na tela, uma única vez.
 * Com prefers-reduced-motion, renderiza o elemento sem animação.
 */
export default function Reveal({ as = 'div', delay = 0, y = 24, children, ...rest }) {
  const reduce = useReducedMotion()
  if (reduce) {
    const Tag = as
    return <Tag {...rest}>{children}</Tag>
  }
  const Motion = m[as]
  return (
    <Motion
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.6, ease: EASE, delay }}
      {...rest}
    >
      {children}
    </Motion>
  )
}
