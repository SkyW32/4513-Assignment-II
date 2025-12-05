import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
} from '@mui/material'
import { X } from 'lucide-react'

interface AboutDialogProps {
  open: boolean
  onClose: () => void
}

/**
 * Modal dialog describing the project and credits.
 */
const AboutDialog = ({ open, onClose }: AboutDialogProps) => (
  <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
    <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
      About This Project
      <IconButton onClick={onClose} aria-label="Close about dialog">
        <X size={16} />
      </IconButton>
    </DialogTitle>
    <DialogContent dividers className="space-y-4 text-sm text-brand">
      <p>
        Meridian Collective is a single-page commerce experience built for COMP 4513 Assignment 2. It
        showcases routing, context-driven state, analytics dashboards, modals, and responsive layouts.
      </p>
      <section className="space-y-1">
        <p className="text-xs uppercase tracking-[0.3em] text-brand-muted">Technologies</p>
        <ul className="list-disc pl-5 text-sm">
          <li>Vite + React 18 + TypeScript</li>
          <li>React Router, Tailwind CSS, MUI, Recharts</li>
          <li>react-hot-toast, lucide-react icons, localStorage hooks</li>
        </ul>
      </section>
      <section className="space-y-1">
        <p className="text-xs uppercase tracking-[0.3em] text-brand-muted">Team</p>
        <ul className="list-disc pl-5 text-sm">
          <li>Skylar W — Front-end & product design</li>
        </ul>
      </section>
      <section className="space-y-1">
        <p className="text-xs uppercase tracking-[0.3em] text-brand-muted">Credits</p>
        <ul className="list-disc pl-5 text-sm">
          <li>Dataset: Ryan Connolly&apos;s public clothing CSV</li>
          <li>Imagery: Curated Unsplash editorials + street style photography</li>
        </ul>
      </section>
      <section className="space-y-1">
        <p className="text-xs uppercase tracking-[0.3em] text-brand-muted">Links</p>
        <ul className="list-disc pl-5 text-sm">
          <li>
            <a
              href="https://github.com/skylarw/comp4513-a2"
              target="_blank"
              rel="noreferrer"
              className="font-semibold underline"
            >
              GitHub repository
            </a>
          </li>
        </ul>
      </section>
    </DialogContent>
    <DialogActions>
      <Button onClick={onClose}>Close</Button>
    </DialogActions>
  </Dialog>
)

export default AboutDialog


