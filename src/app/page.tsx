'use client'
import { useState } from 'react'

const transactions = [
  { id: 'tx001', date: 'Mar 22, 2025', from: 'Anonymous', amount: 500, purpose: 'School supplies – Kano State', status: 'Delivered', txHash: 'a3f...9bc' },
  { id: 'tx002', date: 'Mar 20, 2025', from: 'Emeka O.', amount: 1200, purpose: 'Medical kits – Rural Lagos', status: 'In Transit', txHash: 'b7d...4ef' },
  { id: 'tx003', date: 'Mar 18, 2025', from: 'NGO Relief', amount: 5000, purpose: 'Borehole drilling – Borno', status: 'Delivered', txHash: 'c9a...2gh' },
  { id: 'tx004', date: 'Mar 15, 2025', from: 'Diaspora DAO', amount: 3000, purpose: 'Teacher salaries – April batch', status: 'Pending', txHash: 'd1e...6ij' },
]

const statusColors: Record<string, string> = { Delivered: '#10b981', 'In Transit': '#3b82f6', Pending: '#f59e0b' }

export default function Home() {
  const [donated, setDonated] = useState(false)
  const [amount, setAmount] = useState('50')

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Hero */}
      <div style={{ background: '#0f172a', color: '#fff', padding: '0 0 60px' }}>
        <nav style={{ padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 20, fontWeight: 800 }}>Clear<span style={{ color: '#34d399' }}>Give</span></div>
          <div style={{ fontSize: 13, color: '#64748b', background: '#1e293b', padding: '8px 16px', borderRadius: 8 }}>Every transaction on Stellar is public</div>
        </nav>
        <div style={{ maxWidth: 800, margin: '0 auto', padding: '50px 40px 0', textAlign: 'center' }}>
          <h1 style={{ fontSize: 52, fontWeight: 800, lineHeight: 1.1, marginBottom: 16 }}>
            Every dollar,<br /><span style={{ color: '#34d399' }}>tracked on-chain.</span>
          </h1>
          <p style={{ color: '#94a3b8', fontSize: 18, maxWidth: 480, margin: '0 auto 40px', lineHeight: 1.6 }}>No black boxes. No middlemen. Donate with USDC and trace your impact to the final delivery.</p>

          {/* Donate Widget */}
          {!donated ? (
            <div style={{ background: '#1e293b', borderRadius: 20, padding: 28, maxWidth: 400, margin: '0 auto' }}>
              <div style={{ fontSize: 13, color: '#94a3b8', marginBottom: 16, textAlign: 'left' }}>DONATE IN USDC</div>
              <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                {['10', '25', '50', '100'].map(v => (
                  <button key={v} onClick={() => setAmount(v)} style={{ flex: 1, padding: '10px', background: amount === v ? '#34d399' : '#0f172a', color: amount === v ? '#0f172a' : '#94a3b8', border: '1px solid #334155', borderRadius: 8, cursor: 'pointer', fontWeight: 700, fontFamily: 'inherit' }}>${v}</button>
                ))}
              </div>
              <div style={{ position: 'relative', marginBottom: 16 }}>
                <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', fontSize: 16 }}>$</span>
                <input value={amount} onChange={e => setAmount(e.target.value)} style={{ width: '100%', padding: '12px 14px 12px 28px', background: '#0f172a', border: '1px solid #334155', borderRadius: 10, color: '#fff', fontSize: 18, fontWeight: 700, fontFamily: 'inherit', boxSizing: 'border-box' }} />
              </div>
              <button onClick={() => setDonated(true)} style={{ width: '100%', background: '#34d399', border: 'none', borderRadius: 10, padding: '14px', fontSize: 15, fontWeight: 700, color: '#0f172a', cursor: 'pointer', fontFamily: 'inherit' }}>
                Donate ${amount} USDC →
              </button>
            </div>
          ) : (
            <div style={{ background: '#1e293b', borderRadius: 20, padding: 28, maxWidth: 400, margin: '0 auto' }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>🎉</div>
              <div style={{ fontWeight: 700, fontSize: 20, marginBottom: 8 }}>Thank you!</div>
              <div style={{ color: '#94a3b8', fontSize: 14, marginBottom: 16 }}>Your ${amount} donation is on Stellar. Track it below in real time.</div>
              <div style={{ background: '#0f172a', borderRadius: 10, padding: '12px 16px', fontSize: 12, color: '#34d399', fontFamily: 'monospace' }}>TX: e2f...8ka · confirmed</div>
            </div>
          )}
        </div>
      </div>

      {/* Transaction Feed */}
      <div style={{ maxWidth: 860, margin: '0 auto', padding: '60px 24px' }}>
        <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 8 }}>Live fund flow</h2>
        <p style={{ color: '#64748b', marginBottom: 28, fontSize: 15 }}>Every transaction is recorded on the Stellar public ledger.</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {transactions.map(tx => (
            <div key={tx.id} style={{ border: '1px solid #e2e8f0', borderRadius: 16, padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 8 }}>
                  <span style={{ fontWeight: 700, fontSize: 18 }}>${tx.amount.toLocaleString()}</span>
                  <span style={{ background: statusColors[tx.status] + '18', color: statusColors[tx.status], fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 20 }}>{tx.status}</span>
                </div>
                <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 4 }}>{tx.purpose}</div>
                <div style={{ fontSize: 12, color: '#94a3b8' }}>From: {tx.from} · {tx.date}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 11, fontFamily: 'monospace', color: '#64748b', background: '#f8fafc', padding: '6px 10px', borderRadius: 8 }}>{tx.txHash}</div>
                <div style={{ fontSize: 11, color: '#3b82f6', marginTop: 6, cursor: 'pointer' }}>View on Stellar →</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
