/* ============================================
   FitPro MVP - AI Assistant Chat Widget
   ============================================ */

class AIAssistant {
    constructor() {
        this.isOpen = false;
        this.messages = [
            {
                type: 'bot',
                text: '¡Hola! 👋 Soy tu asistente virtual de FitPro. Estoy disponible 24/7 para ayudarte con tus dudas sobre el programa.',
                time: 'Ahora'
            }
        ];
        this.init();
    }

    init() {
        this.createWidget();
        this.bindEvents();
    }

    createWidget() {
        // Create widget container
        const widget = document.createElement('div');
        widget.className = 'ai-assistant-widget';
        widget.innerHTML = `
      <!-- Floating Button -->
      <button class="ai-assistant-btn" aria-label="Abrir asistente">
        <span class="ai-btn-icon">🤖</span>
        <span class="ai-btn-pulse"></span>
      </button>

      <!-- Chat Window -->
      <div class="ai-chat-window">
        <div class="ai-chat-header">
          <div class="ai-chat-header-info">
            <div class="ai-chat-avatar">🤖</div>
            <div class="ai-chat-header-text">
              <h4>Asistente FitPro</h4>
              <span class="ai-status"><span class="ai-status-dot"></span>Disponible 24/7</span>
            </div>
          </div>
          <button class="ai-chat-close" aria-label="Cerrar chat">✕</button>
        </div>
        
        <div class="ai-chat-messages" id="aiMessages"></div>
        
        <div class="ai-quick-replies">
          <button class="ai-quick-reply" data-message="¿Cómo empiezo el reto?">¿Cómo empiezo?</button>
          <button class="ai-quick-reply" data-message="¿Qué incluye el plan?">¿Qué incluye?</button>
          <button class="ai-quick-reply" data-message="¿Puedo cancelar?">¿Puedo cancelar?</button>
        </div>

        <div class="ai-chat-input">
          <input type="text" placeholder="Escribe tu pregunta..." id="aiInput" />
          <button class="ai-send-btn" id="aiSend">
            <span>➤</span>
          </button>
        </div>
      </div>
    `;

        document.body.appendChild(widget);

        // Add styles
        this.addStyles();

        // Store references
        this.widget = widget;
        this.btn = widget.querySelector('.ai-assistant-btn');
        this.chatWindow = widget.querySelector('.ai-chat-window');
        this.closeBtn = widget.querySelector('.ai-chat-close');
        this.messagesContainer = widget.querySelector('#aiMessages');
        this.input = widget.querySelector('#aiInput');
        this.sendBtn = widget.querySelector('#aiSend');
        this.quickReplies = widget.querySelectorAll('.ai-quick-reply');

        // Render initial messages
        this.renderMessages();
    }

    addStyles() {
        const styles = document.createElement('style');
        styles.textContent = `
      .ai-assistant-widget { position: fixed; bottom: 24px; right: 24px; z-index: 9999; font-family: 'Inter', sans-serif; }
      @media (max-width: 1023px) { .ai-assistant-widget { bottom: 90px; } }
      
      .ai-assistant-btn { width: 60px; height: 60px; border-radius: 50%; background: linear-gradient(135deg, #FF6B35, #00D9FF); border: none; cursor: pointer; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 20px rgba(255, 107, 53, 0.4); transition: all 0.3s ease; position: relative; }
      .ai-assistant-btn:hover { transform: scale(1.1); box-shadow: 0 6px 30px rgba(255, 107, 53, 0.5); }
      .ai-btn-icon { font-size: 28px; }
      .ai-btn-pulse { position: absolute; width: 100%; height: 100%; border-radius: 50%; background: linear-gradient(135deg, #FF6B35, #00D9FF); animation: pulse 2s infinite; opacity: 0; }
      @keyframes pulse { 0% { transform: scale(1); opacity: 0.5; } 100% { transform: scale(1.5); opacity: 0; } }
      
      .ai-chat-window { position: absolute; bottom: 80px; right: 0; width: 380px; max-width: calc(100vw - 48px); height: 500px; max-height: calc(100vh - 150px); background: #1A1A2E; border: 1px solid rgba(255,255,255,0.1); border-radius: 20px; display: flex; flex-direction: column; overflow: hidden; opacity: 0; visibility: hidden; transform: translateY(20px) scale(0.95); transition: all 0.3s ease; box-shadow: 0 20px 50px rgba(0,0,0,0.5); }
      .ai-chat-window.active { opacity: 1; visibility: visible; transform: translateY(0) scale(1); }
      
      .ai-chat-header { display: flex; align-items: center; justify-content: space-between; padding: 16px 20px; background: linear-gradient(135deg, rgba(255,107,53,0.2), rgba(0,217,255,0.2)); border-bottom: 1px solid rgba(255,255,255,0.1); }
      .ai-chat-header-info { display: flex; align-items: center; gap: 12px; }
      .ai-chat-avatar { width: 44px; height: 44px; border-radius: 50%; background: linear-gradient(135deg, #FF6B35, #00D9FF); display: flex; align-items: center; justify-content: center; font-size: 24px; }
      .ai-chat-header-text h4 { font-size: 16px; font-weight: 600; color: white; margin: 0 0 4px; }
      .ai-status { display: flex; align-items: center; gap: 6px; font-size: 12px; color: #00C853; }
      .ai-status-dot { width: 8px; height: 8px; background: #00C853; border-radius: 50%; animation: blink 2s infinite; }
      @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
      .ai-chat-close { width: 32px; height: 32px; border-radius: 50%; background: rgba(255,255,255,0.1); border: none; color: #B0B0C0; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s; }
      .ai-chat-close:hover { background: rgba(255,255,255,0.2); color: white; }
      
      .ai-chat-messages { flex: 1; overflow-y: auto; padding: 20px; display: flex; flex-direction: column; gap: 16px; }
      .ai-message { display: flex; gap: 10px; max-width: 85%; animation: fadeIn 0.3s ease; }
      @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
      .ai-message.bot { align-self: flex-start; }
      .ai-message.user { align-self: flex-end; flex-direction: row-reverse; }
      .ai-message-avatar { width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 16px; flex-shrink: 0; }
      .ai-message.bot .ai-message-avatar { background: linear-gradient(135deg, #FF6B35, #00D9FF); }
      .ai-message.user .ai-message-avatar { background: #252542; }
      .ai-message-bubble { padding: 12px 16px; border-radius: 16px; font-size: 14px; line-height: 1.5; }
      .ai-message.bot .ai-message-bubble { background: #252542; color: #E0E0E0; border-bottom-left-radius: 4px; }
      .ai-message.user .ai-message-bubble { background: linear-gradient(135deg, #FF6B35, #E55A2B); color: white; border-bottom-right-radius: 4px; }
      .ai-message-time { font-size: 11px; color: #6B6B80; margin-top: 4px; }
      .ai-message.user .ai-message-time { text-align: right; }
      
      .ai-quick-replies { display: flex; flex-wrap: wrap; gap: 8px; padding: 0 20px 12px; }
      .ai-quick-reply { padding: 8px 16px; background: rgba(0,217,255,0.1); border: 1px solid rgba(0,217,255,0.3); border-radius: 20px; color: #00D9FF; font-size: 13px; cursor: pointer; transition: all 0.2s; }
      .ai-quick-reply:hover { background: rgba(0,217,255,0.2); border-color: #00D9FF; }
      
      .ai-chat-input { display: flex; gap: 10px; padding: 16px 20px; background: #12121F; border-top: 1px solid rgba(255,255,255,0.1); }
      .ai-chat-input input { flex: 1; padding: 12px 16px; background: #1E1E32; border: 1px solid rgba(255,255,255,0.1); border-radius: 12px; color: white; font-size: 14px; outline: none; transition: border-color 0.2s; }
      .ai-chat-input input:focus { border-color: #00D9FF; }
      .ai-chat-input input::placeholder { color: #6B6B80; }
      .ai-send-btn { width: 44px; height: 44px; border-radius: 12px; background: linear-gradient(135deg, #FF6B35, #E55A2B); border: none; color: white; font-size: 18px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.2s; }
      .ai-send-btn:hover { transform: scale(1.05); box-shadow: 0 4px 15px rgba(255,107,53,0.4); }
      
      .ai-typing { display: flex; gap: 4px; padding: 12px 16px; }
      .ai-typing-dot { width: 8px; height: 8px; background: #6B6B80; border-radius: 50%; animation: typing 1.4s infinite; }
      .ai-typing-dot:nth-child(2) { animation-delay: 0.2s; }
      .ai-typing-dot:nth-child(3) { animation-delay: 0.4s; }
      @keyframes typing { 0%, 60%, 100% { transform: translateY(0); } 30% { transform: translateY(-6px); } }
    `;
        document.head.appendChild(styles);
    }

    bindEvents() {
        // Toggle chat
        this.btn.addEventListener('click', () => this.toggle());
        this.closeBtn.addEventListener('click', () => this.close());

        // Send message
        this.sendBtn.addEventListener('click', () => this.sendMessage());
        this.input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });

        // Quick replies
        this.quickReplies.forEach(btn => {
            btn.addEventListener('click', () => {
                const message = btn.getAttribute('data-message');
                this.input.value = message;
                this.sendMessage();
            });
        });

        // Close on outside click
        document.addEventListener('click', (e) => {
            if (this.isOpen && !this.widget.contains(e.target)) {
                this.close();
            }
        });
    }

    toggle() {
        this.isOpen ? this.close() : this.open();
    }

    open() {
        this.isOpen = true;
        this.chatWindow.classList.add('active');
        this.btn.style.display = 'none';
        this.input.focus();
    }

    close() {
        this.isOpen = false;
        this.chatWindow.classList.remove('active');
        this.btn.style.display = 'flex';
    }

    sendMessage() {
        const text = this.input.value.trim();
        if (!text) return;

        // Add user message
        this.messages.push({ type: 'user', text, time: 'Ahora' });
        this.renderMessages();
        this.input.value = '';

        // Show typing indicator
        this.showTyping();

        // Simulate bot response
        setTimeout(() => {
            this.hideTyping();
            const response = this.getBotResponse(text);
            this.messages.push({ type: 'bot', text: response, time: 'Ahora' });
            this.renderMessages();
        }, 1500);
    }

    getBotResponse(message) {
        const msg = message.toLowerCase();

        if (msg.includes('empiezo') || msg.includes('comenzar') || msg.includes('inicio')) {
            return '¡Excelente decisión! 🎯 Para empezar el reto solo necesitas:\n\n1️⃣ Elegir tu plan\n2️⃣ Completar tu perfil\n3️⃣ Ver el video de bienvenida\n\n¡Todo está diseñado para que comiences hoy mismo!';
        }
        if (msg.includes('incluye') || msg.includes('contiene') || msg.includes('tiene')) {
            return '📦 El plan incluye:\n\n✅ Videos de entrenamiento diarios\n✅ Plan de alimentación personalizado\n✅ Acceso a la comunidad\n✅ Soporte 24/7 conmigo\n✅ Retos semanales\n✅ Material descargable\n\n¿Te gustaría saber más sobre algún módulo específico?';
        }
        if (msg.includes('cancelar') || msg.includes('reembolso') || msg.includes('devolucion')) {
            return '🔒 Ofrecemos garantía de satisfacción de 7 días. Si no estás conforme, te devolvemos el 100% de tu inversión sin preguntas.\n\nPuedes cancelar en cualquier momento desde tu perfil.';
        }
        if (msg.includes('precio') || msg.includes('costo') || msg.includes('cuanto')) {
            return '💰 Tenemos 3 planes disponibles:\n\n🥉 Mensual: $29/mes\n🥇 Reto 21D: $49 (el más popular)\n💎 Premium: $99/trimestre\n\n¿Cuál te interesa conocer mejor?';
        }
        if (msg.includes('hola') || msg.includes('buenas') || msg.includes('hey')) {
            return '¡Hola! 👋 ¿En qué puedo ayudarte hoy? Puedo resolver tus dudas sobre el programa, planes, o cómo comenzar tu transformación.';
        }

        return '¡Gracias por tu mensaje! 💪 Un miembro de nuestro equipo te responderá pronto. Mientras tanto, ¿hay algo más en lo que pueda ayudarte con información del programa?';
    }

    renderMessages() {
        this.messagesContainer.innerHTML = this.messages.map(msg => `
      <div class="ai-message ${msg.type}">
        <div class="ai-message-avatar">${msg.type === 'bot' ? '🤖' : '👤'}</div>
        <div>
          <div class="ai-message-bubble">${msg.text.replace(/\n/g, '<br>')}</div>
          <div class="ai-message-time">${msg.time}</div>
        </div>
      </div>
    `).join('');

        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }

    showTyping() {
        const typing = document.createElement('div');
        typing.className = 'ai-message bot';
        typing.id = 'aiTyping';
        typing.innerHTML = `
      <div class="ai-message-avatar">🤖</div>
      <div class="ai-message-bubble ai-typing">
        <div class="ai-typing-dot"></div>
        <div class="ai-typing-dot"></div>
        <div class="ai-typing-dot"></div>
      </div>
    `;
        this.messagesContainer.appendChild(typing);
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }

    hideTyping() {
        const typing = document.getElementById('aiTyping');
        if (typing) typing.remove();
    }
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    new AIAssistant();
});
