import { useState, useRef, useEffect } from 'react';

interface ChatWindowProps {
  chatbotUrl: string;
  isOpen: boolean;
  onClose: () => void;
}

interface ChatbotState {
  conversationMode: string;
  messageCount: number;
  maxMessages: number;
}

export default function ChatWindow({ chatbotUrl, isOpen, onClose }: ChatWindowProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [chatState, setChatState] = useState<ChatbotState>({
    conversationMode: '',
    messageCount: 0,
    maxMessages: 20
  });
  
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const dragRef = useRef({ startX: 0, startY: 0, offsetX: 0, offsetY: 0 });

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      const { type, conversationMode, messageCount, maxMessages } = event.data;
      
      if (type === 'chatbot-state' || type === 'message-added' || type === 'mode-changed') {
        setChatState(prev => ({
          conversationMode: conversationMode || prev.conversationMode,
          messageCount: messageCount !== undefined ? messageCount : prev.messageCount,
          maxMessages: maxMessages || prev.maxMessages
        }));
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const handleReset = () => {
    if (iframeRef.current?.contentWindow) {
      iframeRef.current.contentWindow.postMessage(
        { type: 'reset-conversation' },
        '*'
      );
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragRef.current = {
      startX: e.clientX - position.x,
      startY: e.clientY - position.y,
      offsetX: position.x,
      offsetY: position.y
    };
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    
    const newX = e.clientX - dragRef.current.startX;
    const newY = e.clientY - dragRef.current.startY;
    
    setPosition({ x: newX, y: newY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging]);

  if (!isOpen) return null;

  const getModeLabel = () => {
    if (!chatState.conversationMode) return '';
    return chatState.conversationMode === 'customer' ? 'I am a customer' :
           chatState.conversationMode === 'technical' ? 'I need technical support' :
           chatState.conversationMode === 'partner' ? 'I am a partner' :
           chatState.conversationMode === 'demo' ? 'I want info/product demo' : '';
  };

  return (
    <div 
      style={{ 
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        width: '450px',
        height: '650px',
        backgroundColor: 'white',
        borderRadius: '12px',
        boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
        display: 'flex',
        flexDirection: 'column',
        zIndex: 999999,
        transform: `translate(${position.x}px, ${position.y}px)`,
        maxHeight: 'calc(100vh - 40px)',
        maxWidth: 'calc(100vw - 40px)'
      }}
    >
      {/* Header */}
      <div 
        onMouseDown={handleMouseDown}
        style={{
          background: '#302ab2',
          color: 'white',
          padding: '12px 16px',
          borderRadius: '12px 12px 0 0',
          cursor: 'move',
          userSelect: 'none',
          flexShrink: 0
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '24px' }}>💬</span>
            <span style={{ fontWeight: 600 }}>DocuBot</span>
          </div>
          <button 
            onClick={onClose}
            style={{
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'transparent',
              border: 'none',
              color: 'white',
              fontSize: '20px',
              cursor: 'pointer',
              borderRadius: '4px'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
            aria-label="Close chat"
          >
            ✕
          </button>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {chatState.conversationMode && (
              <span style={{ color: 'rgba(255,255,255,0.9)' }}>{getModeLabel()}</span>
            )}
            <span style={{ color: 'rgba(255,255,255,0.9)' }}>
              {chatState.messageCount}/{chatState.maxMessages} messages
            </span>
          </div>
          <button
            onClick={handleReset}
            style={{
              padding: '4px 12px',
              background: '#3638e5',
              border: 'none',
              borderRadius: '4px',
              color: 'white',
              fontSize: '12px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '4px'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.3)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
          >
            🔄 Start Over
          </button>
        </div>
      </div>
      
      {/* iframe Container */}
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden', borderRadius: '0 0 12px 12px' }}>
        <iframe 
          ref={iframeRef}
          src={`${chatbotUrl}?embed=true`}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            border: 'none'
          }}
          title="DocuBot Chat Assistant"
          allow="clipboard-write"
        />
      </div>
    </div>
  );
}