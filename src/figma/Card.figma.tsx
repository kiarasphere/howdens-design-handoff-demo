import figma from '@figma/code-connect'
import { Card } from '../components/Card'

/**
 * Code Connect — Homestead Trade Card
 * Figma: https://www.figma.com/design/JaA8N2mL8g3AT36kM5qxNB/Homestead-Trade-Design-Handoff-Demo?node-id=1-17
 */
figma.connect(
  Card,
  'https://www.figma.com/design/JaA8N2mL8g3AT36kM5qxNB/Homestead-Trade-Design-Handoff-Demo?node-id=1-17',
  {
    props: {
      padding: figma.enum('padding', {
        sm: 'sm',
        md: 'md',
        lg: 'lg',
      }),
      elevated: figma.boolean('Elevated'),
      children: figma.children('Content'),
    },
    example: ({ padding, elevated, children }) => (
      <Card padding={padding} elevated={elevated}>
        {children}
      </Card>
    ),
  },
)
