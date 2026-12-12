import { type EmailData, intentLabels, pillClass, urgencyLabel } from '../lib/demo-data'

export default function Inbox({ emails, selectedId, onSelect }: {
  emails: EmailData[]
  selectedId: number
  onSelect: (id: number) => void
}) {
  return (
    <>
      <h1>Inbox</h1>
      <p className="sub">B2B emails sorted by urgency. Click a row for AI classification.</p>
      <div className="card">
        <table className="inbox-table">
          <thead>
            <tr>
              <th>Company</th>
              <th>Subject</th>
              <th>Intent</th>
              <th>Urgency</th>
              <th>Buying signal</th>
              <th>Approval</th>
            </tr>
          </thead>
          <tbody>
            {emails.map(e => (
              <tr key={e.id} className={`inbox-row ${e.id === selectedId ? 'sel' : ''}`} onClick={() => onSelect(e.id)}>
                <td>
                  <div className="company-name">{e.company}</div>
                  <div className="contact-name">{e.contact}</div>
                </td>
                <td className="subj">
                  {e.subject}
                  <div className="contact-name">{e.time}</div>
                </td>
                <td><span className={`pill ${pillClass[e.intent] || ''}`}>{intentLabels[e.intent] || e.intent}</span></td>
                <td><span className={`pill u-${e.urgency}`}>{urgencyLabel[e.urgency] || e.urgency}</span></td>
                <td>
                  <div className="signal-bar">
                    <div className="bar"><span className="bar-fill" style={{ width: `${e.signal * 10}%` }} /></div>
                    <span className="mono">{e.signal}/10</span>
                  </div>
                </td>
                <td><span className={`pill ${e.approval ? 'appr-yes' : 'appr-no'}`}>{e.approval ? 'Approval needed' : 'Auto-handled'}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="hint">Tip: rows with "Approval needed" are held for human sign-off.</p>
    </>
  )
}
