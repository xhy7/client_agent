document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  let socket = null; 

  if (loginForm) {
    const quickReplySelect = document.getElementById('quickReplySelect');
    if (quickReplySelect) {
        quickReplySelect.addEventListener('change', function() {
        const selectedText = this.value; 
        if (selectedText) {
            document.getElementById('messageInput').value = selectedText;
            this.value = ''; 
        }
        });
    }
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault(); 
      const usernameInput = document.getElementById('username').value;
      const passwordInput = document.getElementById('password').value;

      try {
        const response = await fetch('/api/chat/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: usernameInput, password: passwordInput })
        });
        const result = await response.json();

        if (result.status === 'success') {
          document.getElementById('loginBox').classList.add('d-none');
          document.getElementById('chatContainer').classList.remove('d-none');

          socket = io(); 

          socket.on('receive_message', (msgData) => {
            const messageBox = document.getElementById('messageBox');
            
            if (msgData.sender !== '客服') {
              messageBox.innerHTML += `<div class="message customer"><strong>${msgData.sender}:</strong> ${msgData.text}</div>`;
              
              const infoPanel = document.getElementById('customerInfoPanel');
              const now = new Date();
              const timeStr = now.getHours() + ':' + String(now.getMinutes()).padStart(2, '0');
              
              infoPanel.innerHTML = `
                <div class="card border-0 shadow-sm mb-3">
                  <div class="card-body p-2">
                    <div class="fw-bold text-primary">👤 ${msgData.sender}</div>
                    <div class="small text-muted mt-1">接入时间: ${timeStr}</div>
                    <div class="mt-2 d-flex justify-content-between align-items-center">
                      <span class="badge bg-warning text-dark" id="statusBadge">未处理</span>
                      <button class="btn btn-sm btn-outline-success py-0" style="font-size: 0.8rem;" 
                              onclick="document.getElementById('statusBadge').className='badge bg-success'; document.getElementById('statusBadge').innerText='已处理'">
                        标为已处理
                      </button>
                    </div>
                  </div>
                </div>
              `;
            } else {
              messageBox.innerHTML += `<div class="message admin"><strong>${msgData.sender}:</strong> ${msgData.text}</div>`;
            }
            
            messageBox.scrollTop = messageBox.scrollHeight; 
          });

          document.getElementById('sendBtn').addEventListener('click', () => {
            const inputEle = document.getElementById('messageInput');
            const content = inputEle.value.trim();
            if (content && socket) {
              socket.emit('send_message', { sender: '客服', text: content });
              
              const messageBox = document.getElementById('messageBox');
              messageBox.innerHTML += `<div class="message admin"><strong>我:</strong> ${content}</div>`;
              messageBox.scrollTop = messageBox.scrollHeight;
              
              inputEle.value = ''; 
            }
          });

        } else {
          alert('登录失败：' + result.message);
        }
      } catch (error) {
        console.error('系统错误:', error);
      }
    });
  }
});