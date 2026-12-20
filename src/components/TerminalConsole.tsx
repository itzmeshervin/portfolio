import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, X, Maximize2, Minus, ChevronRight, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface CommandLog {
  command: string;
  output: React.ReactNode;
  type: 'success' | 'error' | 'info' | 'system';
}

export const TerminalConsole: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<CommandLog[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [isBooting, setIsBooting] = useState(false);
  const [bootText, setBootText] = useState('');

  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  // Boot sequence
  useEffect(() => {
    if (isOpen && history.length === 0 && !isBooting) {
      setIsBooting(true);
      const bootSequence = [
        'INITIALIZING TERMINAL OS v2.0.4...',
        'ESTABLISHING SECURE CONNECTION...',
        'ENCRYPTION HANDSHAKE: AES-256-GCM [OK]',
        'MOUNTING VIRTUAL FILE SYSTEM [OK]',
        'ACCESS GRANTED. WELCOME, OPERATOR.',
        'Type "help" for a list of available commands.'
      ];
      
      let i = 0;
      const interval = setInterval(() => {
        if (i < bootSequence.length) {
          setBootText(prev => prev + (prev ? '\n' : '') + bootSequence[i]);
          i++;
        } else {
          clearInterval(interval);
          setTimeout(() => {
            setIsBooting(false);
            setHistory([{
              command: 'sys.boot()',
              output: 'System loaded successfully. Type "help" to begin.',
              type: 'system'
            }]);
            inputRef.current?.focus();
          }, 500);
        }
      }, 150);
      
      return () => clearInterval(interval);
    }
  }, [isOpen]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [history, bootText, isBooting]);

  const handleCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    
    if (!trimmedCmd) return;
    
    // Add to command history for up/down navigation
    setCommandHistory(prev => [...prev, trimmedCmd]);
    setHistoryIndex(-1);

    let output: React.ReactNode = '';
    let type: 'success' | 'error' | 'info' | 'system' = 'success';

    switch (trimmedCmd) {
      case 'help':
        output = (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
            <div><span className="text-cyber">whoami</span> - Display user info</div>
            <div><span className="text-cyber">skills</span> - List technical skills</div>
            <div><span className="text-cyber">projects</span> - View mission files</div>
            <div><span className="text-cyber">contact</span> - Establish secure comms</div>
            <div><span className="text-cyber">clear</span> - Clear terminal output</div>
            <div><span className="text-cyber">theme</span> - Toggle dark/light mode</div>
            <div><span className="text-cyber">exit</span> - Close terminal connection</div>
            <div><span className="text-cyber">sudo</span> - Elevated privileges</div>
          </div>
        );
        type = 'info';
        break;
      
      case 'whoami':
        output = (
          <div className="mt-2 pl-2 border-l-2 border-neon/30">
            <p><span className="text-neon/60">Name:</span> Shervin J</p>
            <p><span className="text-neon/60">Role:</span> Cybersecurity Engineer @ ThinkPalm Technologies</p>
            <p><span className="text-neon/60">Focus:</span> SIEM, Cloud Security, CAASM, VAPT</p>
            <p><span className="text-neon/60">Location:</span> Kerala, India</p>
            <p className="mt-2 text-cyber cursor-pointer hover:underline" onClick={() => navigate('/about')}>› Execute: /about.exe</p>
          </div>
        );
        break;
        
      case 'skills':
        output = (
          <div className="mt-2 pl-2 border-l-2 border-amber/30">
            <p className="text-amber mb-1">[+] Analyzing capability matrix...</p>
            <ul className="list-none space-y-1">
              <li>› Wazuh SIEM & EDR Architecture</li>
              <li>› Cloud Security (AWS CloudTrail)</li>
              <li>› Web & Mobile Application VAPT</li>
              <li>› Linux Administration & Hardening</li>
              <li>› CAASM (Attack Surface Management)</li>
              <li>› IoT/UAV Telemetry Research</li>
            </ul>
          </div>
        );
        break;
        
      case 'projects':
      case 'ls':
        output = 'Accessing mission files directory... Redirecting to /projects.';
        setTimeout(() => navigate('/projects'), 800);
        break;
        
      case 'contact':
      case 'email':
        output = 'Initializing secure transmission channel... Redirecting to /contact.';
        setTimeout(() => navigate('/contact'), 800);
        break;
        
      case 'clear':
        setHistory([]);
        return;
        
      case 'exit':
      case 'close':
        setIsOpen(false);
        return;
        
      case 'theme':
        output = 'SYSTEM OVERRIDE: Light mode has been permanently purged from this terminal.';
        type = 'error';
        break;
        
      case 'sudo':
      case 'sudo su':
        output = 'shervin is not in the sudoers file. This incident will be reported.';
        type = 'error';
        break;
        
      case 'rm -rf /':
        output = 'Permission denied. System is locked in read-only mode.';
        type = 'error';
        break;
        
      default:
        output = `Command not found: ${trimmedCmd}. Type "help" for available commands.`;
        type = 'error';
    }

    setHistory(prev => [...prev, { command: cmd, output, type }]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIdx = historyIndex < commandHistory.length - 1 ? historyIndex + 1 : historyIndex;
        setHistoryIndex(newIdx);
        setInput(commandHistory[commandHistory.length - 1 - newIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIdx = historyIndex - 1;
        setHistoryIndex(newIdx);
        setInput(commandHistory[commandHistory.length - 1 - newIdx]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setInput('');
      }
    }
  };

  // Floating button state
  if (!isOpen) {
    return (
      <button
        data-theme="dark"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-5 right-5 z-40 p-3 bg-surface/80 backdrop-blur-xl border border-line/10 text-neon rounded-2xl hover:border-neon/40 hover:bg-neon/10 transition-all duration-300 group shadow-lg flex items-center justify-center"
        aria-label="Open Terminal"
      >
        <TerminalIcon size={24} className="group-hover:scale-110 transition-transform" />
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-neon rounded-full animate-ping opacity-75"></span>
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-neon rounded-full"></span>
      </button>
    );
  }

  // Terminal window state
  return (
    <div
      data-theme="dark"
      className={`fixed z-50 transition-all duration-300 ease-in-out font-mono ${
        isMaximized 
          ? 'inset-0 m-0' 
          : 'bottom-5 right-5 w-[calc(100vw-2.5rem)] md:w-[600px]'
      } ${
        isMinimized
          ? 'h-12'
          : isMaximized
            ? 'h-full'
            : 'h-[400px] max-h-[80vh]'
      }`}
    >
      <div className={`flex flex-col w-full h-full overflow-hidden shadow-2xl border border-line/10 ${isMaximized ? 'rounded-none' : 'rounded-2xl'}`}>
        
        {/* Header bar */}
        <div className="bg-surface border-b border-line/10 px-4 py-2 flex items-center justify-between select-none">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <button 
                onClick={() => setIsOpen(false)}
                className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500 flex items-center justify-center group transition-colors"
              >
                <X size={8} className="opacity-0 group-hover:opacity-100 text-black" />
              </button>
              <button 
                onClick={() => setIsMinimized(!isMinimized)}
                className="w-3 h-3 rounded-full bg-yellow-500/80 hover:bg-yellow-500 flex items-center justify-center group transition-colors"
              >
                <Minus size={8} className="opacity-0 group-hover:opacity-100 text-black" />
              </button>
              <button 
                onClick={() => {
                  setIsMaximized(!isMaximized);
                  if (isMinimized) setIsMinimized(false);
                }}
                className="w-3 h-3 rounded-full bg-green-500/80 hover:bg-green-500 flex items-center justify-center group transition-colors"
              >
                <Maximize2 size={8} className="opacity-0 group-hover:opacity-100 text-black" />
              </button>
            </div>
            <span className="font-terminal text-xs text-neon/70 tracking-widest hidden sm:inline-flex items-center gap-2">
              <TerminalIcon size={12} />
              shervin@hackfolio:~
            </span>
          </div>
          <span className="font-terminal text-[10px] text-neon/40 hidden md:block">
            TCP_PORT: 443 | SECURE_CHANNEL
          </span>
        </div>

        {/* Content area */}
        {!isMinimized && (
          <div 
            className="flex-1 bg-[#0b0b0e] p-4 overflow-y-auto text-xs md:text-sm scrollbar-thin font-terminal text-neon"
            onClick={() => inputRef.current?.focus()}
          >
            {/* Boot sequence */}
            {isBooting && (
              <div className="text-cyber/80 whitespace-pre-wrap leading-relaxed mb-4">
                {bootText}
                <span className="ml-1 inline-block h-[1em] w-2 align-text-bottom bg-cyber" style={{ animation: "blink 1s step-end infinite" }} />
              </div>
            )}
            
            {/* Command history */}
            {!isBooting && history.map((log, index) => (
              <div key={index} className="mb-4">
                {log.type !== 'system' && (
                  <div className="flex items-start">
                    <span className="text-cyber mr-2">root@hackfolio:~$</span>
                    <span className="text-white">{log.command}</span>
                  </div>
                )}
                <div className={`mt-1 leading-relaxed ${
                  log.type === 'error' ? 'text-red-alert' :
                  log.type === 'system' ? 'text-cyber/80' :
                  'text-neon/80'
                }`}>
                  {log.output}
                </div>
              </div>
            ))}
            
            {/* Input area */}
            {!isBooting && (
              <div className="flex items-center">
                <span className="text-cyber mr-2 flex-shrink-0">root@hackfolio:~$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex-1 bg-transparent outline-none border-none text-white shadow-none focus:ring-0 p-0 m-0"
                  spellCheck={false}
                  autoComplete="off"
                  autoFocus
                />
              </div>
            )}
            
            <div ref={bottomRef} />
          </div>
        )}
      </div>
    </div>
  );
};
