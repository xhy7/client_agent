// client/public/js/client-chat.js
document.addEventListener('DOMContentLoaded', () => {
  const myNickname = '访客_' + Math.floor(Math.random() * 10000);
  
  const socket = io();

  socket.on('receive_message', (msgData) => {
    const messageBox = document.getElementById('messageBox');
    
    if (msgData.sender === '客服') {
      messageBox.innerHTML += `<div class="message admin"><strong>👩‍💻 ${msgData.sender}:</strong> ${msgData.text}</div>`;
      messageBox.scrollTop = messageBox.scrollHeight;
    }
  });

  document.getElementById('sendBtn').addEventListener('click', () => {
    const inputEle = document.getElementById('messageInput');
    const content = inputEle.value.trim();
    
    if (content && socket) {
      socket.emit('send_message', { sender: myNickname, text: content });
      
      const messageBox = document.getElementById('messageBox');
      messageBox.innerHTML += `<div class="message me"><strong>我 (${myNickname}):</strong> ${content}</div>`;
      messageBox.scrollTop = messageBox.scrollHeight;
      
      inputEle.value = '';
    }
  });
});