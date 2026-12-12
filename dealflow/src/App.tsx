import { useState } from 'react'
import { emails, dashboard, intentLabels, pillClass, urgencyLabel, type EmailData } from './lib/demo-data'
import Inbox from './components/Inbox'
import Classification from './components/Classification'
import AgentActions from './components/AgentActions'
import DashboardView from './components/Dashboard'

type Tab = 'inbox' | 'class' | 'agent' | 'dash'

export default function App() {
  const [tab, setTab] = useState<Tab>('inbox')
  const [selectedId, setSelectedId] = useState<number>(emails[0]?.id || 1)

  const tabs: { id: Tab; label: string }[] = [
    { id: 'inbox', label: 'Email Inbox' },
    { id: 'class', label: 'Classification' },
    { id: 'agent', label: 'Agent Actions' },
    { id: 'dash', label: 'Dashboard' },
  ]

  return (
    <div className="app">
      <header>
        <div className="brand">DealFlow AI <span className="brand-sub">· Sales Inbox</span></div>
        <nav>
          {tabs.map(t => (
            <button key={t.id} className={tab === t.id ? 'on' : ''} onClick={() => setTab(t.id)}>
              {t.label}
            </button>
          ))}
        </nav>
        <div className="who">Ayse Demir · Satis Muduru · Kuzey Bolge</div>
      </header>
      <main>
        {tab === 'inbox' && <Inbox emails={emails} selectedId={selectedId} onSelect={(id) => { setSelectedId(id); setTab('class') }} />}
        {tab === 'class' && <Classification emails={emails} selectedId={selectedId} onSelect={setSelectedId} />}
        {tab === 'agent' && <AgentActions emails={emails} selectedId={selectedId} onSelect={setSelectedId} />}
        {tab === 'dash' && <DashboardView data={dashboard} />}
      </main>
    </div>
  )
}