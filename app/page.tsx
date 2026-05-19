'use client'

import { encodePassphrase, generateRoomId, randomString } from '@/lib/client-utils'
import { useRouter } from 'next/navigation'
import { Suspense, useState } from 'react'
import styles from '../styles/Home.module.css'

function DemoMeetingTab(props: { label: string }) {
  const router = useRouter()
  const [e2ee, setE2ee] = useState(false)
  const [sharedPassphrase, setSharedPassphrase] = useState(randomString(64))
  const startMeeting = () => {
    if (e2ee) {
      router.push(`/rooms/${generateRoomId()}#${encodePassphrase(sharedPassphrase)}`)
    } else {
      router.push(`/rooms/${generateRoomId()}`)
    }
  }

  return (
    <div className={styles.tabContent}>
      <p style={{ margin: 0 }}>Experimente o Meet gratuitamente.</p>
      <button style={{ marginTop: '1rem' }} className="lk-button" onClick={startMeeting}>
        Nova reunião instantânea
      </button>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ display: 'flex', flexDirection: 'row', gap: '1rem' }}>
          <input
            id="use-e2ee"
            type="checkbox"
            checked={e2ee}
            onChange={(ev) => setE2ee(ev.target.checked)}
          ></input>
          <label htmlFor="use-e2ee">Ativar criptografia de ponta a ponta</label>
        </div>
        {e2ee && (
          <div style={{ display: 'flex', flexDirection: 'row', gap: '1rem' }}>
            <label htmlFor="passphrase">Frase secreta</label>
            <input
              id="passphrase"
              type="password"
              value={sharedPassphrase}
              onChange={(ev) => setSharedPassphrase(ev.target.value)}
            />
          </div>
        )}
      </div>
    </div>
  )
}

export default function Page() {
  return (
    <main className={styles.main} data-lk-theme="default">
      <div className="header" style={{ paddingBottom: 20 }}>
        <img src="/images/livekit-meet-home.svg" alt="LiveKit Meet" width="360" height="45" />
      </div>
      <Suspense fallback="Loading">
        <DemoMeetingTab label="Demo" />
      </Suspense>
    </main>
  )
}
