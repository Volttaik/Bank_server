"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { Landmark, Globe, ShieldCheck, Activity } from 'lucide-react';

const generateHex = (len: number) => {
  let result = '0x';
  for (let i = 0; i < len; i++) {
    result += '0123456789ABCDEF'[Math.floor(Math.random() * 16)];
  }
  return result;
};

const randomNumber = (min: number, max: number) => Math.floor(Math.random() * (max - min) + min).toLocaleString();
const randomTxn = () => Array.from({ length: 16 }, () => Math.floor(Math.random() * 10)).join('');

function CodeRainColumn({ delay, left, speed }: { delay: number; left: number; speed: number }) {
  const [text, setText] = useState('');
  useEffect(() => {
    const interval = setInterval(() => {
      const chars = Array.from({ length: 20 }, () => '0123456789ABCDEFabcdef$%#@!&*+=<>{}[]'[Math.floor(Math.random() * 36)]).join('\n');
      setText(chars);
    }, 200);
    return () => clearInterval(interval);
  }, []);
  return (
    <div
      className="absolute text-[10px] leading-[14px] whitespace-pre opacity-20 pointer-events-none"
      style={{ left: `${left}%`, color: 'hsl(160, 100%, 50%)', animation: `code-rain ${speed}s linear ${delay}s infinite`, fontFamily: 'JetBrains Mono, monospace' }}
    >
      {text}
    </div>
  );
}

function MatrixBackground() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: (i / 30) * 100 + Math.random() * 3,
        delay: Math.random() * 5,
        speed: 6 + Math.random() * 8
      })).map(col => (
        <CodeRainColumn key={col.id} left={col.left} delay={col.delay} speed={col.speed} />
      ))}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{ background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,170,0.03) 2px, rgba(0,255,170,0.03) 4px)' }}
      />
    </div>
  );
}

function LiveSystemFeed() {
  const [feed, setFeed] = useState<string[][]>([]);
  useEffect(() => {
    const generate = () => Array.from({ length: 8 }, () => [generateHex(4), randomNumber(100000000, 999999999), generateHex(4)]);
    setFeed(generate());
    const int = setInterval(() => setFeed(generate()), 2000);
    return () => clearInterval(int);
  }, []);
  return (
    <div className="panel border border-emerald-900/60 bg-black/60 backdrop-blur-sm p-3 rounded">
      <div className="text-[10px] tracking-[0.2em] text-emerald-400/80 mb-2 font-semibold">LIVE SYSTEM FEED</div>
      <div className="space-y-0.5 font-mono text-[10px]">
        {feed.map((row, i) => (
          <div key={i} className="flex gap-3 text-emerald-500/70">
            <span className="text-cyan-500/60">{row[0]}</span>
            <span>{row[1]}</span>
            <span className="text-cyan-500/60">{row[2]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function TransactionStream() {
  const [txns, setTxns] = useState<string[]>([]);
  useEffect(() => {
    const generate = () => Array.from({ length: 9 }, () => randomTxn());
    setTxns(generate());
    const int = setInterval(() => setTxns(generate()), 1500);
    return () => clearInterval(int);
  }, []);
  return (
    <div className="panel border border-emerald-900/60 bg-black/60 backdrop-blur-sm p-3 rounded">
      <div className="text-[10px] tracking-[0.2em] text-emerald-400/80 mb-2 font-semibold">TRANSACTION STREAM</div>
      <div className="space-y-0.5 font-mono text-[10px]">
        {txns.map((txn, i) => (
          <div key={i} className="flex gap-2">
            <span className="text-cyan-500/60">TXN</span>
            <span className="text-emerald-500/70">{txn}</span>
            <span className="text-green-400 font-semibold">SUCCESS</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function CoreSystemLog() {
  const logs = [
    ">> Initializing secure connection...",
    ">> Accessing TREASURY GRID...",
    ">> Synchronizing with partner banks...",
    ">> Encryption Protocol: AES-256",
    ">> Multi-Layer Security: ACTIVE",
    ">> Biometric Validation: VERIFIED",
    ">> System Integrity: 100%"
  ];
  return (
    <div className="panel border border-emerald-900/60 bg-black/60 backdrop-blur-sm p-3 rounded">
      <div className="text-[10px] tracking-[0.2em] text-emerald-400/80 mb-2 font-semibold">CORE SYSTEM LOG</div>
      <div className="space-y-0.5 font-mono text-[10px] text-emerald-500/70">
        {logs.map((log, i) => (
          <div key={i}>
            {(log.includes('ACTIVE') || log.includes('VERIFIED') || log.includes('100%')) ? (
              <>
                {log.split(/:(.*)/)[0]}:
                <span className="text-green-400 font-semibold">{log.split(/:(.*)/)[1]}</span>
              </>
            ) : log}
          </div>
        ))}
      </div>
    </div>
  );
}

function NetworkNodes() {
  const nodes = ['NEW YORK', 'LONDON', 'WARSAW', 'BRUSSELS', 'SINGAPORE', 'HONG KONG', 'DUBAI', 'TORONTO'];
  return (
    <div className="panel border border-emerald-900/60 bg-black/60 backdrop-blur-sm p-3 rounded">
      <div className="text-[10px] tracking-[0.2em] text-emerald-400/80 mb-2 font-semibold">NETWORK NODES</div>
      <div className="space-y-0.5 font-mono text-[10px]">
        {nodes.map((node, i) => (
          <div key={i} className="flex justify-between">
            <span className="text-emerald-500/70">NODE {String(i + 1).padStart(2, '0')} - {node}</span>
            <span className="text-green-400 font-semibold">ACTIVE</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SecurityProtocol() {
  const protocols = [
    ['FIREWALL:', 'ACTIVE'],
    ['INTRUSION DETECTION:', 'ACTIVE'],
    ['DATA ENCRYPTION:', 'AES-256'],
    ['ENDPOINT PROTECTION:', 'ACTIVE'],
    ['DEVICE VALIDATION:', 'VERIFIED'],
    ['SESSION SECURITY:', 'HIGH']
  ];
  return (
    <div className="panel border border-emerald-900/60 bg-black/60 backdrop-blur-sm p-3 rounded">
      <div className="text-[10px] tracking-[0.2em] text-emerald-400/80 mb-2 font-semibold">SECURITY PROTOCOL</div>
      <div className="space-y-0.5 font-mono text-[10px]">
        {protocols.map(([k, v], i) => (
          <div key={i} className="flex justify-between">
            <span className="text-emerald-500/70">{k}</span>
            <span className={v === 'VERIFIED' ? 'text-yellow-400 font-semibold' : 'text-cyan-400 font-semibold'}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SystemPerformance() {
  const [metrics, setMetrics] = useState([23, 41, 37, 28]);
  useEffect(() => {
    const int = setInterval(() => {
      setMetrics([
        15 + Math.floor(Math.random() * 30),
        30 + Math.floor(Math.random() * 30),
        25 + Math.floor(Math.random() * 30),
        15 + Math.floor(Math.random() * 30)
      ]);
    }, 3000);
    return () => clearInterval(int);
  }, []);
  const labels = ['CPU USAGE:', 'MEMORY USAGE:', 'NETWORK LOAD:', 'DISK I/O:'];
  return (
    <div className="panel border border-emerald-900/60 bg-black/60 backdrop-blur-sm p-3 rounded">
      <div className="text-[10px] tracking-[0.2em] text-emerald-400/80 mb-2 font-semibold">SYSTEM PERFORMANCE</div>
      <div className="space-y-1.5 font-mono text-[10px]">
        {labels.map((label, i) => (
          <div key={i} className="flex items-center justify-between gap-2">
            <span className="text-emerald-500/70 whitespace-nowrap">{label}</span>
            <span className="text-cyan-400 font-semibold w-8 text-right">{metrics[i]}%</span>
            <div className="w-16 h-2 bg-emerald-950 rounded-sm overflow-hidden">
              <div
                className="h-full rounded-sm transition-all duration-1000"
                style={{
                  width: `${metrics[i]}%`,
                  background: metrics[i] > 60 ? '#ef4444' : metrics[i] > 40 ? '#eab308' : '#00ffaa'
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function HexDump() {
  const [lines, setLines] = useState<string[][]>([]);
  useEffect(() => {
    const generate = () => Array.from({ length: 6 }, (_, i) => [
      `0x${(161 + i * 16).toString(16).toUpperCase().padStart(2, '0')}`,
      ...Array.from({ length: 12 }, () => Math.floor(Math.random() * 256).toString(16).toUpperCase().padStart(2, '0'))
    ]);
    setLines(generate());
    const int = setInterval(() => setLines(generate()), 2500);
    return () => clearInterval(int);
  }, []);
  return (
    <div className="space-y-0.5 font-mono text-[10px]">
      {lines.map((line, i) => (
        <div key={i} className="flex gap-2">
          <span className="text-cyan-500/60">{line[0]}</span>
          <span className="text-emerald-500/50">{line.slice(1).join(' ')}</span>
        </div>
      ))}
    </div>
  );
}

function SystemTerminal() {
  const logs = [
    '[INFO] Connection established with Treasury Mainframe...',
    '[INFO] Payment validation: Thanh Pham - BMO Account *****4321',
    '[INFO] Payment status: COMPLETED on client side',
    '[INFO] Treasury confirmation: RECEIVED',
    '[INFO] All related agencies: CONFIRMED',
    '[INFO] Guarantee Schedule: IN EFFECT',
    '[INFO] Funds scheduled for credit: ON OR BEFORE WEDNESDAY',
    '[INFO] System pushing transfer to settlement layer..',
    '[SUCCESS] Transaction is on track. Awaiting final settlement.'
  ];
  const [time, setTime] = useState("");
  
  useEffect(() => {
    const d = new Date();
    setTime(`${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`);
  }, []);

  return (
    <div className="panel border border-emerald-900/60 bg-black/60 backdrop-blur-sm p-3 rounded">
      <div className="text-[10px] tracking-[0.2em] text-emerald-400/80 mb-2 font-semibold">SYSTEM TERMINAL</div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="space-y-0.5 font-mono text-[10px] text-emerald-500/70">
          {logs.map((log, i) => (
            <div key={i} className={log.includes('[SUCCESS]') ? 'text-green-400 font-semibold' : ''}>
              {time}:{String(31 + i * 2).padStart(2, '0')} {log}
            </div>
          ))}
        </div>
        <HexDump />
      </div>
    </div>
  );
}

function StatusBadge({ icon, title, lines }: { icon: React.ReactNode; title: string; lines: string[] }) {
  return (
    <div className="flex items-center gap-3 px-4 py-2 border border-emerald-900/40 bg-black/40 rounded">
      <div className="text-emerald-400 shrink-0">{icon}</div>
      <div>
        <div className="text-[10px] tracking-[0.15em] text-emerald-300/90 font-semibold">{title}</div>
        {lines.map((line, i) => (
          <div key={i} className="text-[9px] text-emerald-500/60">
            {(line.includes('ACTIVE') || line.includes('RECEIVED') || line.includes('CLEARED') || line.includes('APPROVED')) ? (
              <>
                {line.split(/:(.*)/)[0]}:
                <span className="text-green-400 font-semibold">{line.split(/:(.*)/)[1]}</span>
              </>
            ) : line}
          </div>
        ))}
      </div>
    </div>
  );
}

function NotesAlerts() {
  return (
    <div className="panel border border-emerald-900/60 bg-black/60 backdrop-blur-sm p-3 rounded">
      <div className="text-[10px] tracking-[0.2em] text-emerald-400/80 mb-2 font-semibold">NOTE / ALERTS</div>
      <div className="space-y-1 font-mono text-[9px] text-emerald-500/60">
        <p>All systems are operational.</p>
        <p>This transaction is monitored</p>
        <p>24/7 by our secure operations</p>
        <p>center.</p>
        <div className="mt-3 text-[10px] tracking-[0.15em] text-cyan-400/80 font-semibold">
          TRUSTED. SECURED. DELIVERED.
        </div>
      </div>
    </div>
  );
}

function ReceivingAccount() {
  const details = [
    ['ACCOUNT HOLDER:', 'NATE THE GREAT LLC'],
    ['ACCOUNT NUMBER:', '48506-17352'],
    ['ROUTING NUMBER:', '071-025-661'],
    ['ACCOUNT TYPE:', 'CORPORATE TREASURY'],
    ['CURRENCY:', 'USD — UNITED STATES DOLLAR']
  ];
  return (
    <div className="panel border border-cyan-500/40 bg-black/70 backdrop-blur-sm rounded p-4 max-w-2xl mx-auto w-full">
      <div className="text-[10px] tracking-[0.25em] text-cyan-400/80 mb-3 font-semibold text-center">
        💳 RECEIVING ACCOUNT — BENEFICIARY DETAILS
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1.5 font-mono text-[10px]">
        {details.map(([k, v], i) => (
          <div key={i} className="flex justify-between gap-2 py-0.5 border-b border-emerald-900/20">
            <span className="text-emerald-500/50 whitespace-nowrap">{k}</span>
            <span className="text-cyan-300/90 font-semibold text-right">{v}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 text-center text-[8px] tracking-[0.2em] text-green-400/60">
        ✔ ACCOUNT VERIFIED &nbsp;|&nbsp; ✔ KYC APPROVED &nbsp;|&nbsp; ✔ AML CLEARED
      </div>
    </div>
  );
}

function AmountDisplay() {
  const [amount, setAmount] = useState(25024845.01);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const int = setInterval(() => {
      setAmount(a => a + (Math.random() - 0.48) * 100);
    }, 3000);
    return () => clearInterval(int);
  }, []);

  return (
    <div className="text-center py-6">
      <div className="text-[11px] tracking-[0.3em] text-emerald-400/60 mb-3 font-semibold">
        AUTHORIZED TRANSFER AMOUNT
      </div>
      <div
        className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold glow-text"
        style={{
          fontFamily: 'Orbitron, sans-serif',
          color: '#00ffaa',
          textShadow: '0 0 20px rgba(0,255,170,0.6), 0 0 40px rgba(0,255,170,0.3), 0 0 80px rgba(0,255,170,0.15)'
        }}
      >
        ${mounted ? amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '0.00'}
      </div>
      <div className="text-[11px] tracking-[0.3em] text-emerald-400/40 mt-3">
        USD | UNITED STATES DOLLARS
      </div>
    </div>
  );
}

function ActionButtons() {
  const handleAction = useCallback((action: string) => {
    alert(`Action initiated: ${action}`);
  }, []);
  
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 py-4">
      <button
        onClick={() => handleAction('ENTER')}
        className="group flex items-center gap-3 px-8 py-4 border-2 border-emerald-500/50 bg-black/60 rounded hover:border-emerald-400 hover:bg-emerald-950/40 transition-all duration-300 cursor-pointer min-w-[180px]"
      >
        <svg className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
        <div className="text-left">
          <div className="text-sm font-bold text-emerald-300 tracking-wider">ENTER</div>
          <div className="text-[8px] text-emerald-500/60 tracking-wider">PROCEED & CONFIRM</div>
        </div>
      </button>

      <button
        onClick={() => handleAction('REJECT')}
        className="group flex items-center gap-3 px-8 py-4 border-2 border-red-500/70 bg-black/60 rounded reject-glow hover:border-red-400 hover:bg-red-950/30 transition-all duration-300 cursor-pointer min-w-[200px]"
      >
        <svg className="w-7 h-7 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
        <div className="text-left">
          <div className="text-lg font-extrabold text-red-500 tracking-wider">REJECT</div>
          <div className="text-[8px] text-red-400/60 tracking-wider">CANCEL TRANSACTION</div>
        </div>
      </button>

      <button
        onClick={() => handleAction('DIRECT')}
        className="group flex items-center gap-3 px-8 py-4 border-2 border-emerald-500/50 bg-black/60 rounded hover:border-emerald-400 hover:bg-emerald-950/40 transition-all duration-300 cursor-pointer min-w-[180px]"
      >
        <svg className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7M15 5l7 7-7 7" />
        </svg>
        <div className="text-left">
          <div className="text-sm font-bold text-emerald-300 tracking-wider">DIRECT</div>
          <div className="text-[8px] text-emerald-500/60 tracking-wider">ROUTE & FORWARD</div>
        </div>
      </button>
    </div>
  );
}

function Header() {
  const [date, setDate] = useState<Date | null>(null);
  useEffect(() => {
    setDate(new Date());
    const int = setInterval(() => setDate(new Date()), 1000);
    return () => clearInterval(int);
  }, []);
  
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-emerald-900/40 bg-black/70 backdrop-blur px-4 py-3">
      <div className="flex flex-col gap-3 w-full md:w-auto">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full border border-emerald-500/40 flex items-center justify-center shrink-0">
            <svg className="w-4 h-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div className="flex flex-wrap items-center">
            <span className="text-[10px] sm:text-xs tracking-[0.2em] text-emerald-300/90 font-semibold whitespace-nowrap">DIGITAL OPERATING SYSTEM</span>
            <span className="text-[9px] text-emerald-500/40 ml-2">v4.7.2</span>
          </div>
        </div>
        
        {/* Mobile Bank Name */}
        <div className="md:hidden block pl-1">
          <div className="text-lg tracking-[0.15em] text-emerald-200/90 font-bold" style={{ fontFamily: 'Orbitron, sans-serif' }}>
            BANK OF MONTREAL
          </div>
          <div className="text-[8px] tracking-[0.2em] text-emerald-500/40 mt-0.5">INTEGRITY. SECURITY. TRUST</div>
        </div>
      </div>

      {/* Desktop Bank Name */}
      <div className="text-center hidden md:block">
        <div className="text-lg tracking-[0.15em] text-emerald-200/90 font-bold" style={{ fontFamily: 'Orbitron, sans-serif' }}>
          BANK OF MONTREAL
        </div>
        <div className="text-[8px] tracking-[0.2em] text-emerald-500/40 mt-0.5">INTEGRITY. SECURITY. TRUST</div>
      </div>

      <div className="flex flex-row md:flex-row items-center gap-4 text-[9px] text-emerald-500/60 font-mono w-full md:w-auto justify-between md:justify-end border-t border-emerald-900/40 md:border-t-0 pt-2 md:pt-0">
        <div>
          <span className="text-emerald-400/40">TIME: </span>
          <span className="text-emerald-300/80">{date ? date.toLocaleTimeString('en-US', { hour12: false }) : '00:00:00'} UTC</span>
        </div>
        <div>
          <span className="text-emerald-400/40">DATE: </span>
          <span className="text-emerald-300/80">{date ? date.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '00/00/0000'}</span>
        </div>
        <div className="hidden sm:block">
          <span className="text-emerald-400/40">SESSION: </span>
          <span className="text-emerald-300/80">GTB-7719-AX09</span>
        </div>
      </div>
    </div>
  );
}

function SubHeader() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-1 border-b border-emerald-900/30 bg-black/50">
      <div className="text-[9px] font-mono">
        <span className="text-emerald-400/40">SYSTEM STATUS: </span>
        <span className="text-green-400 font-bold">ONLINE</span>
      </div>
      <div className="text-[9px] font-mono">
        <span className="text-emerald-400/40">USER: </span>
        <span className="text-emerald-300/80">TREASURY_ADMIN</span>
      </div>
      <div className="flex items-center gap-1 text-emerald-500/40">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      </div>
    </div>
  );
}

const generateMockTxn = () => {
  const types = ["WIRE OUT", "WIRE IN", "ACH CLEARING", "SWIFT NETWORK", "INTERNAL ROUTING"];
  const type = types[Math.floor(Math.random() * types.length)];
  const id = `TX-${Math.floor(Math.random() * 1000000).toString().padStart(6, '0')}`;
  const amount = (Math.random() * 500000).toLocaleString('en-US', { style: 'currency', currency: 'USD' });
  return { id, type, amount, status: 'VERIFIED', time: new Date().toLocaleTimeString('en-US', { hour12: false }) };
};

function ScrollingTransactions() {
  const [txns, setTxns] = useState<any[]>([]);
  useEffect(() => {
    setTxns(Array.from({ length: 20 }, generateMockTxn));
    
    const int = setInterval(() => {
      setTxns(prev => {
        const newTxns = [generateMockTxn(), ...prev];
        newTxns.pop();
        return newTxns;
      });
    }, 3000);
    return () => clearInterval(int);
  }, []);

  return (
    <div className="border-t border-emerald-900/40 bg-black/80 backdrop-blur-sm overflow-hidden py-3 relative flex items-center mt-auto">
      <div className="absolute left-0 z-10 w-16 md:w-32 h-full bg-gradient-to-r from-[#020605] to-transparent pointer-events-none" />
      <div className="absolute right-0 z-10 w-16 md:w-32 h-full bg-gradient-to-l from-[#020605] to-transparent pointer-events-none" />
      
      <div className="flex animate-marquee whitespace-nowrap min-w-max">
        {[...txns, ...txns].map((txn, i) => (
          <div key={i} className="flex items-center gap-4 px-6 border-r border-emerald-900/30 text-[10px] font-mono">
            <Activity size={12} className="text-emerald-500/50 shrink-0" />
            <span className="text-cyan-500/60">{txn.time}</span>
            <span className="text-emerald-500/80">{txn.id}</span>
            <span className="text-emerald-300">{txn.type}</span>
            <span className="text-emerald-400 font-semibold">{txn.amount}</span>
            <span className="text-green-400">[{txn.status}]</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="terminal-container min-h-screen bg-[#020605] text-emerald-400 font-mono relative overflow-x-hidden">
      <MatrixBackground />
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />
        <SubHeader />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 px-4 py-3">
          <StatusBadge icon={<Landmark size={28} strokeWidth={1.5} />} title="DEPARTMENT OF TREASURY" lines={["CONFIRMATION: RECEIVED", "STATUS: CLEARED"]} />
          <StatusBadge icon={<Globe size={28} strokeWidth={1.5} />} title="GLOBAL CLEARING NETWORK" lines={["STATUS: ACTIVE", "CLEARANCE CODE: GCN-884-221A"]} />
          <StatusBadge icon={<ShieldCheck size={28} strokeWidth={1.5} />} title="COMPLIANCE & REGULATORY" lines={["STATUS: APPROVED", "REFERENCE: CR-7721-09X"]} />
        </div>
        
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-[250px_1fr_250px] gap-4 px-4 pb-4">
          <div className="space-y-3">
            <CoreSystemLog />
            <LiveSystemFeed />
            <TransactionStream />
          </div>
          
          <div className="flex flex-col justify-start xl:justify-center relative">
            <AmountDisplay />
            <ReceivingAccount />
            <ActionButtons />
          </div>
          
          <div className="space-y-3">
            <NetworkNodes />
            <SecurityProtocol />
            <SystemPerformance />
            <NotesAlerts />
          </div>
        </div>
        
        <div className="px-4 py-3">
          <SystemTerminal />
        </div>
        
        <ScrollingTransactions />
      </div>
    </div>
  );
}
