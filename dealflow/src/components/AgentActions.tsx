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
                {email.quoteItems && email.quoteItems.length > 0 && (
                  <div style={{ marginTop: 18, borderTop: '1px solid var(--line)', paddingTop: 14 }}>
                    <p className="sec-t">Quote breakdown</p>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.5 }}>
                      <thead>
                        <tr style={{ color: 'var(--ink3)', borderBottom: '1px solid var(--line)' }}>
                          <th style={{ textAlign: 'left', padding: '6px 8px', fontWeight: 500 }}>Product</th>
                          <th style={{ textAlign: 'left', padding: '6px 8px', fontWeight: 500 }}>SKU</th>
                          <th style={{ textAlign: 'right', padding: '6px 8px', fontWeight: 500 }}>Qty</th>
                          <th style={{ textAlign: 'right', padding: '6px 8px', fontWeight: 500 }}>Unit price</th>
                          <th style={{ textAlign: 'right', padding: '6px 8px', fontWeight: 500 }}>Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {email.quoteItems.map((item, i) => (
                          <tr key={i}>
                            <td style={{ padding: '7px 8px', borderBottom: '1px solid var(--line)' }}>{item.product}</td>
                            <td style={{ padding: '7px 8px', borderBottom: '1px solid var(--line)', color: 'var(--ink3)', fontFamily: 'ui-monospace, monospace', fontSize: 11.5 }}>{item.sku}</td>
                            <td style={{ padding: '7px 8px', borderBottom: '1px solid var(--line)', textAlign: 'right' }}>{item.qty} {item.unit}</td>
                            <td style={{ padding: '7px 8px', borderBottom: '1px solid var(--line)', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{fmtTRY(item.unitPrice)}</td>
                            <td style={{ padding: '7px 8px', borderBottom: '1px solid var(--line)', textAlign: 'right', fontVariantNumeric: 'tabular-nums', fontWeight: 600 }}>{fmtTRY(item.lineTotal)}</td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot>
                        <tr style={{ borderTop: '2px solid var(--steel)', fontWeight: 700 }}>
                          <td colSpan={4} style={{ padding: '9px 8px', textAlign: 'right' }}>Subtotal</td>
                          <td style={{ padding: '9px 8px', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{fmtTRY(pricing.list)}</td>
                        </tr>
                        {email.appliedDisc > 0 && (
                          <tr style={{ color: 'var(--red)' }}>
                            <td colSpan={4} style={{ padding: '4px 8px', textAlign: 'right', fontSize: 12 }}>Discount ({email.appliedDisc}%)</td>
                            <td style={{ padding: '4px 8px', textAlign: 'right', fontSize: 12, fontVariantNumeric: 'tabular-nums' }}>-{fmtTRY(pricing.disc)}</td>
                          </tr>
                        )}
                        <tr style={{ fontWeight: 700, fontSize: 16 }}>
                          <td colSpan={4} style={{ padding: '6px 8px', textAlign: 'right' }}>Total (excl. KDV)</td>
                          <td style={{ padding: '6px 8px', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{fmtTRY(pricing.final)}</td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                )}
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
