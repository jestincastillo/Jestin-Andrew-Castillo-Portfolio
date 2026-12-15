import { useState } from 'react'
import { profile } from '../content/profile'
import { imageUrl } from '../lib/paths'
import Icon from './Icon'
import Lightbox from './Lightbox'

/**
 * Your headshot in the hero, framed like a figure on a spec sheet. Clicking it
 * opens it full-screen. If the photo file hasn't been added yet, the live site
 * leaves the spot out; while running locally it shows where to put the file.
 */
export default function ProfilePhoto() {
  const src = profile.photo ? imageUrl(profile.photo) : ''
  const [failed, setFailed] = useState(false)
  const [open, setOpen] = useState(false)
  const missing = !src || failed

  if (missing && !import.meta.env.DEV) return null

  return (
    <figure className="hero__photo">
      <div className={`frame hero__photo-frame ${missing ? 'frame--missing' : ''}`}>
        {missing ? (
          <div className="frame__placeholder">
            <Icon name="user" size={30} />
            <span>Add your photo</span>
            <code>public/images/{profile.photo || 'profile.jpg'}</code>
          </div>
        ) : (
          <button type="button" className="frame__button" onClick={() => setOpen(true)} aria-label="Enlarge photo">
            <img src={src} alt={`Photo of ${profile.name}`} onError={() => setFailed(true)} />
          </button>
        )}
      </div>
      {profile.photoCaption && <figcaption className="hero__photo-caption label">{profile.photoCaption}</figcaption>}

      {open && (
        <Lightbox
          images={[{ src: profile.photo, alt: `Photo of ${profile.name}` }]}
          index={0}
          onClose={() => setOpen(false)}
          onChange={() => {}}
        />
      )}
    </figure>
  )
}
