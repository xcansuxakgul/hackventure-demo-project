import { type DashboardData, fmtTRY } from '../lib/demo-data'

export default function Dashboard({ data }: { data: DashboardData }) {
  const maxCount = Math.max(...data.intentsToday.map(i => i.count))

  return (
    <>
      <h1>Today, Kuzey Bolge</h1>
      <p className="sub">Monday, 12 December 2026 · processed by DealFlow AI</p>

      <div className="kpis">
        <div className="card kpi">
          <div className="l">Emails processed today</div>
          <div className="v">{data.processedToday}</div>
          <div className="d">{data.autoHandled} auto · {data.approvalSent} for approval</div>
        </div>
        <div className="card kpi">
          <div className="l">Avg processing time</div>
          <div className="v">{data.avgProcessingTime} min</div>
          <div className="d">vs ~{data.manualBaseline} min manual</div>
        </div>
        <div className="card kpi kpi-hero">
          <div className="l">Hours saved today</div>
          <div className="v">{data.hoursSaved} h</div>
          <div className="d">{data.processedToday} emails saved ~42.6 min each</div>
        </div>
        <div className="card kpi">
          <div className="l">Open pipeline</div>
          <div className="v">{fmtTRY(data.pipelineTRY.pending)}</div>
          <div className="d">{data.pipeline.pending} deals pending</div>
        </div>
      </div>

      <div className="row2" style={{ marginTop: 0 }}>
        <div className="card pad">
          <p className="sec-t">Deal pipeline (this month)</p>
          <div className="stack">
            <i style={{ width: '55%', background: 'var(--sage)' }} />
            <i style={{ width: '20%', background: 'var(--red)' }} />
            <i style={{ width: '25%', background: 'var(--amber)' }} />
          </div>
          <div className="legend" style={{ marginBottom: 12 }}>
            <span style={{ '--c': 'var(--sage)' } as React.CSSProperties}>Won</span>
            <span style={{ '--c': 'var(--red)' } as React.CSSProperties}>Lost</span>
            <span style={{ '--c': 'var(--amber)' }as React.CSSProperties}>Pending</span>
          </div>
          <div className="pipe-row"><span>Won · {data.pipeline.won} deals</span><span className="mono"><b>{fmtTRY(data.pipelineTRY.won)}</b></span></div>
          <div className="pipe-row"><span>Lost · {data.pipeline.lost} deals</span><span className="mono"><b>{fmtTRY(data.pipelineTRY.lost)}</b></span></div>
          <div className="pipe-row"><span>Pending · {data.pipeline.pending} deals</span><span className="mono"><b>{fmtTRY(data.pipelineTRY.pending)}</b></span></div>
        </div>

        <div className="card pad">
          <p className="sec-t">Intents today (emails)</p>
          <div className="chart">
            {data.intentsToday.map(item => (
              <div key={item.label} className="col" title={`${item.label}: ${item.count} emails`}>
                <div className="col-val mono">{item.count}</div>
                <div className="bar2" style={{ height: `${(item.count / maxCount) * 100}%` }} />
                <div className="col-label">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="row2">
        <div className="card pad">
          <p className="sec-t">Processing time: AI vs manual</p>
          <div className="probrow" style={{ gridTemplateColumns: '110px 1fr 70px' }}>
            <span>DealFlow AI</span>
            <div className="probtrack"><i style={{ width: '5.3%', background: 'var(--sage)' }} /></div>
            <span className="mono">{data.avgProcessingTime} min</span>
          </div>
          <div className="probrow" style={{ gridTemplateColumns: '110px 1fr 70px' }}>
            <span>Manual</span>
            <div className="probtrack"><i style={{ width: '100%', background: 'var(--ink3)' }} /></div>
            <span className="mono">~{data.manualBaseline} min</span>
          </div>
          <p className="hint" style={{ marginTop: 14 }}>Manual = read, CRM, price, draft, approve.</p>
        </div>

        <div className="card pad">
          <p className="sec-t">Action timeline (today)</p>
          <ul className="tl">
            {data.timeline.map((item, i) => (
              <li key={i}>
                <span className="time">{item.time}</span>
                <span className={`dot ${item.color}`} />
                <span>{item.text}<br /><small>{item.meta}</small></span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  )
}
