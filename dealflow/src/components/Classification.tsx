import { useState } from 'react'
import { type EmailData, intentLabels, pillClass, urgencyLabel } from '../lib/demo-data'

export default function Classification({ emails, selectedId, onSelect }: {
  emails: EmailData[]
  selectedId: number
  onSelect: (id: number) => void
}) {
  const [showRaw, setShowRaw] = useState(false)
  const email = emails.find(e => e.id === selectedId) || emails[0]
  const topIntent = email.intentProbs[0]

  return (
    <>
      <h1>Classification detail</h1>
      <p className="sub">What the decision model inferred from the email.</p>
      <div className="picker">
        {emails.map(e => (
          <button key={e.id} className={e.id === selectedId ? 'on' : ''} onClick={() => { onSelect(e.id); setShowRaw(false) }}>
            {e.company.split(' ')[0]}
          </button>
        ))}
      </div>
      <div className="grid2">
        <div>
          <div className="card pad" style={{ marginBottom: 18 }}>
            <p className="sec-t">Intent probability</p>
            {email.intentProbs.map(([label, prob], i) => (
              <div className="probrow" key={label}>
                <span>{label}</span>
                <div className="probtrack"><i style={{ width: `${prob}%`, background: i === 0 ? 'var(--steel)' : 'var(--ink3)'}} /></div>
                <span className="mono" style={{ textAlign: 'right' }}>{prob}%</span>
              </div>
            ))}
          </div>
          <div className="card pad">
            <p className="sec-t">Raw email</p>
            <div style={{ fontSize: 13, color: 'var(--ink2)', marginBottom: 6 }}>
              <b>{email.company}</b> · {email.contact} · {email.time}
            </div>
            <button className="btn-ghost" onClick={() => setShowRaw(!showRaw)}>
              {showRaw ? 'Hide raw email' : 'Show raw email'}
            </button>
            <div className={`raw-text ${showRaw ? 'open' : ''}`}>{email.raw}</div>
          </div>
        </div>
        <div>
          <div className="card pad" style={{ marginBottom: 18 }}>
            <p className="sec-t">Classification</p>
            <div className="kv">
              <div>Primary intent</div>
              <div><span className={`pill ${pillClass[email.intent]}`}>{intentLabels[email.intent]}</span></div>
              <div>Urgency</div>
              <div><span className={`pill u-${email.urgency}`}>{urgencyLabel[email.urgency]}</span></div>
              <div>Approval needed</div>
              <div><span className={`pill ${email.approval ? 'appr-yes' : 'appr-no'}`}>{email.approval ? 'Yes' : 'No'}</span></div>
              <div>Confidence (intent)</div>
              <div className="mono">{topIntent ? topIntent[1] : 0}%</div>
              <div>Model</div>
              <div>Decision model · email v3</div>
            </div>
          </div>
          <div className="card pad" style={{ marginBottom: 18, display: 'flex', gap: 26, alignItems: 'center' }}>
            <div>
              <p className="sec-t" style={{ marginBottom: 6 }}>Buying signal</p>
              <div className="score-big">{email.signal}<small> / 10</small></div>
            </div>
            <div style={{ flex: 1, fontSize: 13, color: 'var(--ink2)' }}>{email.sigText}</div>
          </div>
          <div className="card pad">
            <p className="sec-t">Primary objection</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span className="big">{email.objection.type}</span>
              <span className="mono" style={{ fontWeight: 600 }}>{email.objection.conf}% confidence</span>
            </div>
            <div className="probtrack" style={{ marginBottom: 10 }}>
              <i style={{ width: `${email.objection.conf}%`, background: 'var(--amber)' }} />
            </div>
            <div style={{ fontSize: 13.5, color: 'var(--ink2)' }}>{email.objection.note}</div>
          </div>
        </div>
      </div>
    </>
  )
}
