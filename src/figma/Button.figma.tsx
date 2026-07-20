import figma from '@figma/code-connect'
import { Button } from '../components/Button'

/**
 * Code Connect — Homestead Trade Button
 * Figma: https://www.figma.com/design/JaA8N2mL8g3AT36kM5qxNB/Homestead-Trade-Design-Handoff-Demo?node-id=1-12
 * Variant nodes look like: variant=primary, size=md
 */
figma.connect(
  Button,
  'https://www.figma.com/design/JaA8N2mL8g3AT36kM5qxNB/Homestead-Trade-Design-Handoff-Demo?node-id=1-12',
  {
    props: {
      variant: figma.enum('variant', {
        primary: 'primary',
        secondary: 'secondary',
        ghost: 'ghost',
      }),
      size: figma.enum('size', {
        sm: 'sm',
        md: 'md',
      }),
      children: figma.string('Label'),
      disabled: figma.boolean('Disabled'),
    },
    example: ({ variant, size, children, disabled }) => (
      <Button variant={variant} size={size} disabled={disabled}>
        {children}
      </Button>
    ),
  },
)
