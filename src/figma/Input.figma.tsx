import figma from '@figma/code-connect'
import { Input } from '../components/Input'

/**
 * Code Connect — Homestead Trade Input
 * Figma: https://www.figma.com/design/JaA8N2mL8g3AT36kM5qxNB/Homestead-Trade-Design-Handoff-Demo?node-id=1-15
 */
figma.connect(
  Input,
  'https://www.figma.com/design/JaA8N2mL8g3AT36kM5qxNB/Homestead-Trade-Design-Handoff-Demo?node-id=1-15',
  {
    props: {
      label: figma.string('Label'),
      placeholder: figma.string('Placeholder'),
      hint: figma.string('Hint'),
      error: figma.string('Error'),
      disabled: figma.boolean('Disabled'),
    },
    example: ({ label, placeholder, hint, error, disabled }) => (
      <Input
        label={label}
        placeholder={placeholder}
        hint={hint}
        error={error}
        disabled={disabled}
      />
    ),
  },
)
