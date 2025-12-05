import type { Destination } from '../types'

export interface DestinationOption {
  id: Destination
  label: string
  description: string
}

export const destinationOptions: DestinationOption[] = [
  {
    id: 'canada',
    label: 'Canada',
    description: 'Ships from Calgary HQ · GST applies',
  },
  {
    id: 'us',
    label: 'United States',
    description: 'Clears through Seattle hub · duties on delivery',
  },
  {
    id: 'international',
    label: 'International',
    description: 'Tracked courier service · duties/fees vary',
  },
]

