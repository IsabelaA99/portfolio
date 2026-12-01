import { profile } from '../data/profile'
import { ui } from '../data/site'
import Modal from './ui/Modal'
import { LinkedInIcon } from './ui/Icons'

export default function ResumeModal({ open, onClose }) {
  const t = ui.resumeModal
  return (
    <Modal open={open} onClose={onClose} title={`${t.title} — ${profile.shortName}`} closeLabel={t.close} wide={profile.resume.available}>
      {profile.resume.available ? (
        <div className="flex flex-col gap-3">
          <iframe src={profile.resume.file} title={t.title} className="h-[70dvh] w-full rounded-lg border border-line bg-white" />
          <a href={profile.resume.file} target="_blank" rel="noreferrer" className="self-start text-sm text-accent underline-offset-4 hover:underline">
            {t.open} ↗
          </a>
        </div>
      ) : (
        <div className="flex flex-col items-start gap-4">
          <p className="text-muted">{t.unavailable}</p>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-accent-strong px-5 py-2.5 font-medium text-white hover:bg-blue-700"
          >
            <LinkedInIcon /> LinkedIn
          </a>
        </div>
      )}
    </Modal>
  )
}
