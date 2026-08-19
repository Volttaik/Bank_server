"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, ShieldCheck, Cpu, Activity, Database, Server, Key } from 'lucide-react';

interface Transaction {
  id: string;
  type: 'DEPOSIT' | 'WITHDRAWAL' | 'TRANSFER';
  amount: number;
  from: string;
  to: string;
  timestamp: Date;
  status: 'PROCESSING' | 'COMPLETED' | 'VERIFIED';
  secId: string;
}

interface LogEntry {
  id: string;
  message: string;
  timestamp: Date;
}

export default function TerminalPage() {
  const [balance, setBalance] = useState(200000.00);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [bgColumns, setBgColumns] = useState<string[][]>([]);
  const [mounted, setMounted] = useState(false);

  // Generate random HEX string
  const genHex = (len: number) => Array.from({length: len}, () => Math.floor(Math.random()*16).toString(16).toUpperCase()).join('');

  useEffect(() => {
    setMounted(true);
    
    // Background Matrix effect generator
    const columns = Array.from({ length: 45 }, () => {
      return Array.from({ length: 40 }, () => genHex(8) + ' ' + genHex(4));
    });
    setBgColumns(columns);

    const bgInterval = setInterval(() => {
      setBgColumns(prev => prev.map(col => {
        const newCol = [...col];
        newCol.pop();
        newCol.unshift(genHex(8) + ' ' + genHex(4));
        return newCol;
      }));
    }, 1000);

    return () => clearInterval(bgInterval);
  }, []);

  // System Logs generator
  useEffect(() => {
    const logMessages = [
      "NODE_738492 CONNECTION SECURE",
      "AUTHORIZATION GRANTED",
      "DATA_STREAM ACTIVE",
      "ENCRYPTING PACKETS...",
      "DATABASE SYNC COMPLETE",
      "FIREWALL VERIFIED",
      "ROUTING PROTOCOL UPDATED"
    ];

    const logInterval = setInterval(() => {
      setLogs(prev => {
        const newLogs = [
          {
            id: genHex(8),
            message: logMessages[Math.floor(Math.random() * logMessages.length)],
            timestamp: new Date()
          },
          ...prev
        ];
        return newLogs.slice(0, 16); // Keep last 16 logs
      });
    }, 1200);

    return () => clearInterval(logInterval);
  }, []);

  // Transactions generator
  useEffect(() => {
    const names = ["CORP_A_FUNDS", "EXCHANGE_0X", "LIQUIDITY_POOL_7", "NODE_SETTLEMENT", "ANON_WALLET", "INTERNAL_TREASURY", "WIRE_GLOBAL"];
    const types: ('DEPOSIT' | 'WITHDRAWAL' | 'TRANSFER')[] = ['DEPOSIT', 'WITHDRAWAL', 'TRANSFER'];
    
    const txInterval = setInterval(() => {
      const type = types[Math.floor(Math.random() * types.length)];
      const amount = parseFloat((Math.random() * 50000 + 100).toFixed(2));
      const from = type === 'DEPOSIT' ? names[Math.floor(Math.random() * names.length)] : 'NATE_THE_GREAT_LLC';
      const to = type === 'WITHDRAWAL' || type === 'TRANSFER' ? names[Math.floor(Math.random() * names.length)] : 'NATE_THE_GREAT_LLC';
      
      const newTx: Transaction = {
        id: 'TX-' + genHex(12),
        type,
        amount,
        from,
        to,
        timestamp: new Date(),
        status: 'PROCESSING',
        secId: 'SEC-' + genHex(8)
      };

      setTransactions(prev => [newTx, ...prev].slice(0, 25)); // Keep last 25

      // Update balance smoothly
      setBalance(prev => {
        if (type === 'DEPOSIT') return prev + amount;
        return prev - amount;
      });

      // Complete transaction after a delay
      setTimeout(() => {
        setTransactions(current => 
          current.map(tx => tx.id === newTx.id ? { ...tx, status: 'VERIFIED' } : tx)
        );
      }, 1500);

    }, 1800); // New tx every 1.8 seconds

    return () => clearInterval(txInterval);
  }, []);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);
  };

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#020507] text-[#00ff9d] font-mono overflow-hidden relative flex flex-col p-2 md:p-6 lg:p-10 selection:bg-[#00ff9d] selection:text-black">
      {/* Background Matrix */}
      <div className="absolute inset-0 overflow-hidden opacity-25 pointer-events-none select-none z-0 flex justify-evenly">
        {bgColumns.map((col, i) => (
          <div 
            key={i} 
            className="flex flex-col text-[7px] leading-relaxed opacity-60"
            style={{ 
              animation: `matrix-scroll ${15 + (i % 6) * 5}s linear infinite`,
              animationDelay: `-${i * 2}s`
            }}
          >
            {col.map((code, j) => (
              <span key={j} className="whitespace-nowrap py-0.5">{code}</span>
            ))}
          </div>
        ))}
      </div>

      {/* Main Terminal UI */}
      <div className="relative z-10 flex-grow flex flex-col max-w-[1400px] mx-auto w-full border border-[#075c48] bg-[#000a0c]/85 shadow-[0_0_40px_rgba(0,255,157,0.12)] backdrop-blur-md overflow-hidden">
        
        {/* Header */}
        <header className="border-b border-[#075c48] p-4 md:p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-gradient-to-r from-[#00ff9d]/5 to-transparent">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Terminal className="w-8 h-8 text-[#00ff9d]" />
              <div className="absolute top-0 right-0 w-2 h-2 bg-[#00ff9d] rounded-full animate-ping" />
            </div>
            <div>
              <h1 className="text-base md:text-lg font-bold tracking-[0.2em] text-[#00ff9d] drop-shadow-[0_0_10px_rgba(0,255,157,0.5)]">BANK OF MONTREAL</h1>
              <div className="text-[8px] md:text-[10px] text-[#589b8a] mt-1 flex items-center gap-2 tracking-widest">
                <Database className="w-3 h-3" /> MAINFRAME_DB: <span className="text-[#00ff9d]">9283740192837401</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-6 text-[10px] tracking-widest">
            <div className="flex flex-col items-end gap-1">
              <span className="text-[#00ff9d] flex items-center gap-2 bg-[#00ff9d]/10 px-2 py-1 border border-[#00ff9d]/30">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00ff9d] animate-pulse" />
                SYSTEM ONLINE
              </span>
              <span className="text-[#589b8a]">NODE: <span className="text-[#48a7ff]">738492</span></span>
            </div>
          </div>
        </header>

        {/* Content Grid */}
        <div className="flex-grow grid grid-cols-1 lg:grid-cols-12 gap-0 border-b border-[#075c48] min-h-0">
          
          {/* Left Panel: Account Details & Balance */}
          <div className="lg:col-span-5 border-r border-[#075c48] p-4 flex flex-col gap-6 bg-[#000506]/50">
            {/* Account Info */}
            <div className="space-y-3">
              <h2 className="text-[#589b8a] text-[10px] tracking-[0.3em] border-b border-[#075c48]/50 pb-2 flex items-center gap-2">
                <Key className="w-3 h-3" /> SECURE IDENTITY
              </h2>
              <div className="grid gap-2 text-[10px] tracking-widest font-bold">
                <div className="flex justify-between border border-[#075c48]/30 bg-[#00ff9d]/[0.02] p-2">
                  <span className="text-[#589b8a]">ROUTING:</span>
                  <span className="text-[#48a7ff]">071-025-661</span>
                </div>
                <div className="flex justify-between border border-[#075c48]/30 bg-[#00ff9d]/[0.02] p-2 items-center">
                  <span className="text-[#589b8a]">ACCOUNT:</span>
                  <span className="text-[#00ff9d] drop-shadow-[0_0_8px_rgba(0,255,157,0.4)] text-xs">NATE THE GREAT LLC</span>
                </div>
                <div className="flex justify-between border border-[#075c48]/30 bg-[#00ff9d]/[0.02] p-2">
                  <span className="text-[#589b8a]">ACCT_NO:</span>
                  <span className="text-[#48a7ff]">48506-17352</span>
                </div>
                <div className="flex justify-between border border-[#075c48]/30 bg-emerald-950/20 p-2">
                  <span className="text-[#589b8a]">SECURITY:</span>
                  <span className="text-emerald-400 flex items-center gap-2"><ShieldCheck className="w-3 h-3"/> VERIFIED</span>
                </div>
              </div>
            </div>

            {/* Live Balance */}
            <div className="flex-grow flex flex-col justify-center items-center py-4">
              <div className="text-center w-full border border-[#00ff9d]/20 bg-[#00ff9d]/[0.03] p-6 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#00ff9d] to-transparent opacity-50" />
                <h3 className="text-[#589b8a] text-[9px] tracking-[0.4em] mb-4">AUTHORIZED DIGITAL VALUE</h3>
                <motion.div 
                  key={balance}
                  initial={{ scale: 1.05, filter: "brightness(1.5)" }}
                  animate={{ scale: 1, filter: "brightness(1)" }}
                  transition={{ duration: 0.3 }}
                  className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-widest break-all text-[#00ff9d] drop-shadow-[0_0_15px_rgba(0,255,157,0.6)]"
                >
                  {formatCurrency(balance)}
                </motion.div>
                <div className="mt-6 flex justify-center gap-6 text-[10px] tracking-[0.2em] text-[#589b8a]">
                  <span className="flex items-center gap-2"><Activity className="w-3 h-3 text-[#00ff9d]" /> LIVE SYNC</span>
                  <span className="flex items-center gap-2"><Server className="w-3 h-3 text-[#48a7ff]" /> UPLINK ESTABLISHED</span>
                </div>
              </div>
            </div>

            {/* System Logs */}
            <div className="h-40 border border-[#075c48]/50 bg-black/40 p-3 flex flex-col">
              <h4 className="text-[9px] tracking-[0.2em] text-[#589b8a] mb-2 border-b border-[#075c48]/50 pb-2">SYSTEM_EVENT_LOG</h4>
              <div className="flex-grow overflow-hidden relative text-[8px] md:text-[9px] tracking-wider">
                <AnimatePresence initial={false}>
                  {logs.map((log, i) => (
                    <motion.div
                      key={log.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1 - (i * 0.15), x: 0 }}
                      exit={{ opacity: 0 }}
                      className="mb-1 whitespace-nowrap text-[#48a7ff]"
                    >
                      <span className="text-[#589b8a]">[{log.timestamp.toISOString().split('T')[1].slice(0,-1)}]</span> {log.message}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Right Panel: Live Transactions */}
          <div className="lg:col-span-7 p-4 flex flex-col h-[600px] lg:h-auto overflow-hidden relative">
            <h2 className="text-[#589b8a] text-[10px] tracking-[0.3em] border-b border-[#075c48] pb-3 mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Cpu className="w-3 h-3 text-[#00ff9d]" /> ACTIVE TRANSACTIONS
              </div>
              <span className="text-[8px] text-[#48a7ff] flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#48a7ff] rounded-full animate-ping" />
                MONITORING STREAM
              </span>
            </h2>
            
            <div className="flex-grow overflow-hidden relative">
              <div className="absolute top-0 left-0 w-full h-12 bg-gradient-to-b from-[#000a0c] to-transparent z-10 pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-full h-12 bg-gradient-to-t from-[#000a0c] to-transparent z-10 pointer-events-none" />
              
              <div className="flex flex-col gap-3 pb-8">
                <AnimatePresence initial={false}>
                  {transactions.map((tx) => (
                    <motion.div
                      key={tx.id}
                      initial={{ opacity: 0, y: -40, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                      className="border border-[#075c48]/60 bg-[#00ff9d]/[0.02] hover:bg-[#00ff9d]/[0.05] transition-colors p-3 grid grid-cols-2 lg:grid-cols-12 gap-2 items-center group relative overflow-hidden"
                    >
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#075c48] group-hover:bg-[#00ff9d] transition-colors" />
                      
                      <div className="flex flex-col overflow-hidden lg:col-span-3 pl-2">
                        <span className="text-[7px] tracking-widest text-[#589b8a] mb-0.5">TX_ID</span>
                        <span className="text-[10px] truncate tracking-wider font-bold" title={tx.id}>{tx.id}</span>
                        <span className="text-[7px] text-[#48a7ff] mt-0.5 tracking-widest">{tx.secId}</span>
                      </div>
                      
                      <div className="flex flex-col lg:col-span-4">
                        <span className="text-[7px] tracking-widest text-[#589b8a] mb-0.5">ROUTING PATH</span>
                        <div className="flex flex-col text-[9px] tracking-wider gap-0.5">
                          <span className="truncate text-red-400">FR: {tx.from}</span>
                          <span className="truncate text-emerald-400">TO: {tx.to}</span>
                        </div>
                      </div>

                      <div className="flex flex-col items-end lg:items-start lg:col-span-3">
                        <span className="text-[7px] tracking-widest text-[#589b8a] mb-0.5">AMOUNT / TYPE</span>
                        <span className={`text-[11px] tracking-wider font-bold ${tx.type === 'DEPOSIT' ? 'text-emerald-400 drop-shadow-[0_0_5px_rgba(52,211,153,0.5)]' : 'text-red-400 drop-shadow-[0_0_5px_rgba(248,113,113,0.5)]'}`}>
                          {tx.type === 'DEPOSIT' ? '+' : '-'}{formatCurrency(tx.amount)}
                        </span>
                        <span className="text-[7px] mt-0.5 tracking-widest">{tx.type}</span>
                      </div>

                      <div className="flex flex-col items-end justify-center lg:col-span-2">
                        <span className={`text-[8px] tracking-widest px-2 py-1 border font-bold ${tx.status === 'VERIFIED' ? 'border-emerald-500 text-emerald-500 bg-emerald-500/10' : 'border-[#48a7ff] text-[#48a7ff] animate-pulse bg-[#48a7ff]/10'}`}>
                          {tx.status}
                        </span>
                        <span className="text-[7px] text-[#589b8a] mt-1 tracking-widest">
                          {tx.timestamp.toLocaleTimeString()}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Controls */}
        <div className="p-4 md:p-6 bg-[#000506] flex flex-col md:flex-row justify-center items-center gap-4 md:gap-8 border-t border-[#00ff9d]/20 relative">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none" />
          
          <button 
            className="w-full md:w-auto min-w-[160px] px-6 py-3 border border-[#00ff9d] text-[#00ff9d] font-bold text-[10px] tracking-[0.3em] hover:bg-[#00ff9d] hover:text-black hover:shadow-[0_0_30px_rgba(0,255,157,0.6)] transition-all duration-300 relative overflow-hidden group"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              ENTER <span className="opacity-0 group-hover:opacity-100 transition-opacity">_</span>
            </span>
            <div className="absolute inset-0 bg-[#00ff9d] transform scale-y-0 group-hover:scale-y-100 transition-transform origin-bottom duration-300 ease-out" />
          </button>

          <button 
            className="w-full md:w-auto min-w-[160px] px-6 py-3 border border-[#ff405f] text-[#ff405f] font-bold text-[10px] tracking-[0.3em] hover:bg-[#ff405f] hover:text-black hover:shadow-[0_0_30px_rgba(255,64,95,0.6)] transition-all duration-300 relative overflow-hidden group"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              REJECT <span className="opacity-0 group-hover:opacity-100 transition-opacity">_</span>
            </span>
            <div className="absolute inset-0 bg-[#ff405f] transform scale-y-0 group-hover:scale-y-100 transition-transform origin-bottom duration-300 ease-out" />
          </button>

          <button 
            className="w-full md:w-auto min-w-[160px] px-6 py-3 border border-[#48a7ff] text-[#48a7ff] font-bold text-[10px] tracking-[0.3em] hover:bg-[#48a7ff] hover:text-black hover:shadow-[0_0_30px_rgba(72,167,255,0.6)] transition-all duration-300 relative overflow-hidden group"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              DIRECT <span className="opacity-0 group-hover:opacity-100 transition-opacity">_</span>
            </span>
            <div className="absolute inset-0 bg-[#48a7ff] transform scale-y-0 group-hover:scale-y-100 transition-transform origin-bottom duration-300 ease-out" />
          </button>
        </div>

      </div>
    </div>
  );
}
