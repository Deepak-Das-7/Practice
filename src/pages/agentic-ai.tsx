import React, { useState, useRef, useEffect } from 'react';
import { pdf, Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import { saveAs } from 'file-saver';
import { Send, Sun, Download, Loader2, Bot, User, Zap, ShieldCheck } from 'lucide-react';

// 1. PDF DOCUMENT STYLING (Standard PDF-compatible styles)
const pdfStyles = StyleSheet.create({
  page: { padding: 50, backgroundColor: '#ffffff', fontFamily: 'Helvetica' },
  header: { borderBottomWidth: 3, borderBottomColor: '#f97316', paddingBottom: 15, marginBottom: 30 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#0f172a' },
  subtitle: { fontSize: 10, color: '#f97316', marginTop: 5, letterSpacing: 1 },
  section: { marginBottom: 25 },
  sectionTitle: { fontSize: 14, fontWeight: 'bold', marginBottom: 10, color: '#334155', textTransform: 'uppercase' },
  summaryCard: { backgroundColor: '#0f172a', padding: 25, borderRadius: 10, color: '#ffffff' },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  label: { fontSize: 11, color: '#94a3b8' },
  value: { fontSize: 12, fontWeight: 'bold' },
  divider: { borderTopWidth: 1, borderTopColor: '#334155', marginTop: 15, paddingTop: 15 },
  totalLabel: { fontSize: 16, fontWeight: 'bold', color: '#fb923c' },
  totalValue: { fontSize: 22, fontWeight: 'bold', color: '#fb923c' },
  footer: { marginTop: 'auto', textAlign: 'center', fontSize: 9, color: '#64748b', borderTopWidth: 1, borderTopColor: '#f1f5f9', paddingTop: 20 }
});

// 2. THE PDF TEMPLATE
const SolarProposalPDF = ({ data }) => (
  <Document>
    <Page size="A4" style={pdfStyles.page}>
      <View style={pdfStyles.header}>
        <Text style={pdfStyles.title}>Solar Investment Proposal</Text>
        <Text style={pdfStyles.subtitle}>HELIOS AI AGENT • RESIDENTIAL SOLUTIONS</Text>
      </View>

      <View style={pdfStyles.section}>
        <Text style={pdfStyles.sectionTitle}>Technical Configuration</Text>
        <View style={pdfStyles.row}>
          <Text style={pdfStyles.label}>Recommended System Size:</Text>
          <Text style={pdfStyles.value}>{data.systemSize} kWp</Text>
        </View>
        <View style={pdfStyles.row}>
          <Text style={pdfStyles.label}>Estimated Annual Generation:</Text>
          <Text style={pdfStyles.value}>{data.annualYield} kWh</Text>
        </View>
        <View style={pdfStyles.row}>
          <Text style={pdfStyles.label}>Module Type:</Text>
          <Text style={pdfStyles.value}>High-Efficiency Mono-PERC</Text>
        </View>
      </View>

      <View style={pdfStyles.summaryCard}>
        <Text style={{ fontSize: 10, color: '#94a3b8', marginBottom: 15 }}>COMMERCIAL SUMMARY</Text>
        <View style={pdfStyles.row}>
          <Text style={{ fontSize: 12 }}>Gross Project Cost</Text>
          <Text style={{ fontSize: 12 }}>{data.totalCost}</Text>
        </View>
        <View style={pdfStyles.row}>
          <Text style={{ fontSize: 12, color: '#4ade80' }}>Estimated Govt. Subsidy</Text>
          <Text style={{ fontSize: 12, color: '#4ade80' }}>{data.subsidy}</Text>
        </View>
        <View style={pdfStyles.divider}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={pdfStyles.totalLabel}>Your Net Investment</Text>
            <Text style={pdfStyles.totalValue}>{data.netCost}</Text>
          </View>
        </View>
      </View>

      <Text style={pdfStyles.footer}>
        Proposal generated on Feb 10, 2026. This is a digital estimate and subject to physical site verification.
      </Text>
    </Page>
  </Document>
);

// 3. MAIN CHAT INTERFACE
const SolarAgentApp = () => {
  const [messages, setMessages] = useState([
    { 
      role: 'ai', 
      content: 'Hello! I am your Helios Solar Assistant. To provide an accurate quote, please tell me your average monthly electricity bill or your available roof area.',
      type: 'text' 
    }
  ]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDownloading, setIsDownloading] = useState(null); // Stores ID of msg being downloaded
  const scrollRef = useRef(null);

  // Auto-scroll when messages update
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isProcessing]);

  // Robust Download Handler
  const handleDownload = async (data, id) => {
    if (isDownloading) return;
    setIsDownloading(id);
    try {
      // Small delay to let UI show "Generating" state
      await new Promise(r => setTimeout(r, 200));
      const blob = await pdf(<SolarProposalPDF data={data} />).toBlob();
      saveAs(blob, `Solar_Proposal_${data.systemSize}kW.pdf`);
    } catch (err) {
      console.error("PDF generation failed:", err);
      alert("Something went wrong with the PDF generation. Please try again.");
    } finally {
      setIsDownloading(null);
    }
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsProcessing(true);

    // Simulate Agent Reasoning
    setTimeout(() => {
      const mockResult = {
        systemSize: (3 + Math.random() * 5).toFixed(1),
        annualYield: "8,920",
        totalCost: "$13,200",
        subsidy: "-$3,960",
        netCost: "$9,240"
      };

      setMessages(prev => [...prev, {
        role: 'ai',
        content: `I have analyzed your requirements. Based on a monthly bill of ${input}, I recommend a ${mockResult.systemSize}kW system. This setup will significantly reduce your grid dependence.`,
        type: 'proposal',
        data: mockResult,
        id: Date.now()
      }]);
      setIsProcessing(false);
    }, 1500);
  };

  return (
    <div className="w-screen h-screen bg-slate-100 flex flex-col overflow-hidden text-slate-900">
      
      {/* FULL WIDTH NAVBAR */}
      <nav className="w-full h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between z-20 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-orange-500 rounded-xl text-white shadow-lg shadow-orange-200">
            <Sun size={24} fill="currentColor" />
          </div>
          <div className="flex flex-col">
            <span className="font-black text-2xl tracking-tighter leading-none">HELIOS</span>
            <span className="text-[10px] font-bold text-orange-500 tracking-widest uppercase">Solar Intelligence</span>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-2 bg-slate-50 px-4 py-2 rounded-full border border-slate-100">
          <ShieldCheck size={16} className="text-blue-500" />
          <span className="text-xs font-semibold text-slate-500 italic">2026 AI Verified Proposal Agent</span>
        </div>
      </nav>

      {/* FULL WIDTH CHAT AREA */}
      <main 
        ref={scrollRef} 
        className="flex-1 w-full overflow-y-auto p-4 md:p-10 space-y-8 scroll-smooth"
      >
        <div className="max-w-5xl mx-auto w-full">
          {messages.map((msg, i) => (
            <div key={i} className={`flex mb-8 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex gap-4 max-w-[90%] md:max-w-[75%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                
                {/* Avatar */}
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm ${
                  msg.role === 'user' ? 'bg-slate-900' : 'bg-white border border-slate-200'
                }`}>
                  {msg.role === 'user' ? <User size={24} className="text-white" /> : <Bot size={24} className="text-orange-500" />}
                </div>
                
                {/* Chat Bubble */}
                <div className={`p-6 rounded-3xl shadow-sm ${
                  msg.role === 'user' 
                  ? 'bg-slate-900 text-white rounded-tr-none' 
                  : 'bg-white border border-slate-200 text-slate-700 rounded-tl-none'
                }`}>
                  <p className="text-sm md:text-base leading-relaxed font-medium">{msg.content}</p>
                  
                  {/* PROPOSAL CARD */}
                  {msg.type === 'proposal' && (
                    <div className="mt-6 bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden">
                      <div className="p-6">
                        <div className="flex justify-between items-center mb-6">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-white rounded-lg border border-slate-200">
                              <Zap size={18} className="text-orange-500" />
                            </div>
                            <span className="text-slate-900 font-bold">{msg.data.systemSize}kWp Solution</span>
                          </div>
                          <span className="text-orange-600 font-black text-xl">{msg.data.netCost}</span>
                        </div>
                        
                        <button 
                          onClick={() => handleDownload(msg.data, msg.id)}
                          disabled={isDownloading === msg.id}
                          className="w-full py-4 bg-orange-500 text-white rounded-xl font-bold text-sm flex items-center justify-center gap-3 hover:bg-orange-600 transition-all cursor-pointer active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed shadow-xl shadow-orange-500/10"
                        >
                          {isDownloading === msg.id ? (
                            <Loader2 className="animate-spin" size={20} />
                          ) : (
                            <Download size={20} />
                          )}
                          {isDownloading === msg.id ? "PREPARING PROPOSAL..." : "DOWNLOAD PDF PROPOSAL"}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}

          {/* AGENT THINKING INDICATOR */}
          {isProcessing && (
            <div className="flex items-center gap-3 text-orange-500 font-black text-[11px] tracking-widest uppercase ml-16">
              <Loader2 className="animate-spin" size={16} /> 
              Analyzing Solar Geometry...
            </div>
          )}
        </div>
      </main>

      {/* FULL WIDTH INPUT BAR */}
      <footer className="w-full bg-white border-t border-slate-200 p-6 md:p-8">
        <div className="max-w-5xl mx-auto flex gap-4">
          <input 
            className="flex-1 bg-slate-100 p-5 rounded-2xl border-none focus:ring-2 focus:ring-orange-500 outline-none text-slate-900 font-medium cursor-text shadow-inner"
            placeholder="Tell Helios about your energy needs..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            disabled={isProcessing}
          />
          <button 
            onClick={handleSend} 
            disabled={isProcessing || !input.trim()}
            className="px-8 bg-orange-500 text-white rounded-2xl cursor-pointer hover:bg-orange-600 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-orange-500/20"
          >
            <Send size={24} fill="currentColor" />
          </button>
        </div>
      </footer>
    </div>
  );
};

export default SolarAgentApp;