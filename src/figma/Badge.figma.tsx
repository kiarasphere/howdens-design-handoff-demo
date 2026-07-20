import figma from '@figma/code-connect'
import { Badge } from '../components/Badge'

/**
 * Code Connect — Homestead Trade Badge
 * Figma: https://www.figma.com/design/JaA8N2mL8g3AT36kM5qxNB/Homestead-Trade-Design-Handoff-Demo?node-id=1-13
 */
figma.connect(
  Badge,
  'https://www.figma.com/design/JaA8N2mL8g3AT36kM5qxNB/Homestead-Trade-Design-Handoff-Demo?node-id=1-13',
  {
    props: {
      tone: figma.enum('tone', {
        neutral: 'neutral',
        success: 'success',
        warning: 'warning',
        info: 'info',
        brand: 'brand',
      }),
      children: figma.string('Label'),
    },
    example: ({ tone, children }) => <Badge tone={tone}>{children}</Badge>,
  },
)
