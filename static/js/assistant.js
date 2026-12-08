/**
 * assistant.js - Client-Side Retrieval Assistant Controller
 * Manages conversational state, calls /api/assistant, and renders cited sources.
 */

document.addEventListener('DOMContentLoaded', () => {
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');
  const chatFeed = document.getElementById('chatFeed');
  const chatLoading = document.getElementById('chatLoading');
  const clearBtn = document.getElementById('clearChatBtn');

  if (!chatForm || !chatInput || !chatFeed) return;

  chatForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const query = chatInput.value.trim();
    if (!query) return;

    chatInput.value = '';
    appendMessage('user', query);

    // Show loading
    chatLoading.style.display = 'flex';
    chatFeed.scrollTop = chatFeed.scrollHeight;

    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query })
      });

      const data = await response.json();
      chatLoading.style.display = 'none';

      if (data.error) {
        appendMessage('bot', data.error);
      } else {
        appendBotResponse(data);
      }
    } catch (err) {
      chatLoading.style.display = 'none';
      appendMessage('bot', 'A connection error occurred while querying the knowledge database. Please try again.');
    }

    chatFeed.scrollTop = chatFeed.scrollHeight;
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      chatFeed.innerHTML = `
        <div class="chat-message bot-message">
          <div class="message-avatar">✨</div>
          <div class="message-body">
            <p>Session conversation history cleared. How may I assist your Ayurvedic and IKS studies?</p>
          </div>
        </div>
      `;
    });
  }
});

function appendMessage(sender, text) {
  const chatFeed = document.getElementById('chatFeed');
  const msgDiv = document.createElement('div');
  msgDiv.className = `chat-message ${sender === 'user' ? 'user-message' : 'bot-message'}`;

  const avatar = document.createElement('div');
  avatar.className = 'message-avatar';
  avatar.textContent = sender === 'user' ? 'You' : '✨';

  const body = document.createElement('div');
  body.className = 'message-body';
  body.innerHTML = formatText(text);

  msgDiv.appendChild(avatar);
  msgDiv.appendChild(body);
  chatFeed.appendChild(msgDiv);
  chatFeed.scrollTop = chatFeed.scrollHeight;
}

function appendBotResponse(data) {
  const chatFeed = document.getElementById('chatFeed');
  const msgDiv = document.createElement('div');
  msgDiv.className = 'chat-message bot-message';

  const avatar = document.createElement('div');
  avatar.className = 'message-avatar';
  avatar.textContent = '✨';

  const body = document.createElement('div');
  body.className = 'message-body';

  // Primary text formatted
  let contentHtml = formatText(data.answer);

  // Informed entries badge row
  if (data.informed_entries && data.informed_entries.length > 0) {
    contentHtml += `
      <div style="margin-top: 12px; padding-top: 10px; border-top: 1px solid #E0D4BA; font-size: 12px;">
        <strong style="color: #996515;">Informed by Curated Knowledge Records:</strong>
        <div style="display: flex; gap: 6px; flex-wrap: wrap; margin-top: 6px;">
          ${data.informed_entries.map(e => `
            <a href="${e.url}" style="background: #FFFFFF; border: 1px solid #D5C6A0; padding: 2px 8px; border-radius: 4px; font-weight: 600; font-size: 11px;">
              ${e.title} &rarr;
            </a>
          `).join('')}
        </div>
      </div>
    `;
  }

  // Cited sources box
  if (data.sources && data.sources.length > 0) {
    contentHtml += `
      <div class="message-sources-box">
        <strong>Exact Cited Sources:</strong>
        <ul style="margin-top: 4px; padding-left: 16px; font-size: 11px;">
          ${data.sources.map(s => `
            <li>
              ${s.title} (${s.citation}) 
              ${s.url ? `<a href="${s.url}" target="_blank" style="text-decoration: underline;">[Verify ↗]</a>` : ''}
            </li>
          `).join('')}
        </ul>
      </div>
    `;
  }

  body.innerHTML = contentHtml;
  msgDiv.appendChild(avatar);
  msgDiv.appendChild(body);
  chatFeed.appendChild(msgDiv);
  chatFeed.scrollTop = chatFeed.scrollHeight;
}

function formatText(raw) {
  if (!raw) return '';
  return raw
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/\n\n/g, '<br><br>')
    .replace(/\n/g, '<br>');
}

// Function called by suggested chip buttons
function askSuggestedQuestion(questionText) {
  const chatInput = document.getElementById('chatInput');
  const chatForm = document.getElementById('chatForm');
  if (chatInput && chatForm) {
    chatInput.value = questionText;
    chatForm.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
  }
}
