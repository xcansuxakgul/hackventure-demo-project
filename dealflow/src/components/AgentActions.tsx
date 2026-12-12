import { type EmailData, totalWithDisc, fmtTRY } from '../lib/demo-data'

export default function AgentActions({ emails, selectedId, onSelect }: {
  emails: EmailData[]
  selectedId: number
  onSelect: (id: number) => void
}) {
  const email = emails.find(e => e.id === selectedId) || emails[0]
  const pricing = totalWithDisc(email)

  return (
    <>
      <h1>Agent actions</h1>
      <p className="sub">What the agent did for this email, and why.</p>
      <div className="picker">
        {emails.map(e => (
          <button key={e.id} className={e.id === selectedId ? 'on' : ''} onClick={() => onSelect(e.id)}>
            {e.company.split(' ')[0]}
          </button>
        ))}
      </div>
      <div className="grid2">
        <div>
          <div className="card pad" style={{ marginBottom: 18 }}>
            <p className="sec-t">Steps taken</p>
            <ul className="steps">
              {email.steps.map((s, i) => (
                <li key={i}>
                  <span className="tick">&#10003;</span>
                  <span>{s[0]}</span>
                  <span className="step-time">{s[1]}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="card pad">
            <p className="sec-t">Pricing</p>
            {email.base ? (
              <>
                <div style={{ fontSize: 13, color: 'var(--ink2)', marginBottom: 10 }}>{email.policy}</div>
                <div className="money">
                  <div>List total<strong className="mono">{fmtTRY(pricing.list)}</strong></div>
                  {email.appliedDisc ? <div>Discount applied<strong className="mono">%{email.appliedDisc}</strong></div> : null}
                  <div>Offer (KDV haric)<strong className="mono">{fmtTRY(pricing.final)}</strong></div>
                </div>
                {email.requestedDisc ? <p className="hint">Customer asked for %{email.requestedDisc}. Agent offered %{email.appliedDisc}.</p> : null}
                {email.qtyLabel ? <p className="hint">{email.qtyLabel} · {fmtTRY(email.base)} {email.unit}</p> : null}
              </>
            ) : (
              <div style={{ fontSize: 13, color: 'var(--ink2)' }}>{email.policy}</div>
            )}
          </div>
        </div>
        <div>
          <div className="card pad">
            <p className="sec-t">Drafted response</p>
            <div className="draft">{email.draft}</div>
            {email.route.hold ? (
              <div className="route hold">
                <h3>&#9208; {email.route.title}</h3>
                <div style={{ fontSize: 13.5, color: 'var(--ink2)' }}>{email.route.text}</div>
                <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                  <button className="btn">Approve & send</button>
                  <button className="btn-ghost">Edit draft</button>
                </div>
              </div>
            ) : (
              <div className="route auto">
                <h3>&#10003; {email.route.title}</h3>
                <div style={{ fontSize: 13.5, color: 'var(--ink2)' }}>{email.route.text}</div>
                <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                  <button className="btn-ghost">View sent email</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
