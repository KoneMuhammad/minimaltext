let wllama
const messages = [];

if (sessionStorage.getItem('wentToDownload')) {
  console.log(sessionStorage.getItem('wentToDownload'))

  let model = 'https://huggingface.co/Qwen/Qwen3-0.6B-GGUF/resolve/main/Qwen3-0.6B-Q8_0.gguf';

  const ramCount = new URLSearchParams(location.search).get('ramCount')

  switch (Number(ramCount)) {
    case 4: // Qwen3 0.6B Q8_0, 639 MB
      model = 'https://huggingface.co/Qwen/Qwen3-0.6B-GGUF/resolve/main/Qwen3-0.6B-Q8_0.gguf';
      break;

    case 8: // Qwen3 1.7B Q8_0, 1.83 GB
      model = 'https://huggingface.co/unsloth/Qwen3-1.7B-GGUF/resolve/main/Qwen3-1.7B-Q8_0.gguf';
      break;

    case 16: // Qwen3 4B Q6_K, 3.31 GB
      model = 'https://huggingface.co/unsloth/Qwen3-4B-GGUF/resolve/main/Qwen3-4B-Q6_K.gguf';
      break;

    case 32: // Qwen3 14B Q6_K, 12.1 GB
      model = 'https://huggingface.co/unsloth/Qwen3-14B-GGUF/resolve/main/Qwen3-14B-Q6_K.gguf';
      break;
    case 64:
      model = 'HuggingFace/model-for-64gb'
      break
  }
  const { Wllama } = await import('@wllama/wllama');
  const { default: WasmFromCDN } = await import('@wllama/wllama/esm/wasm-from-cdn.js');

  wllama = new Wllama(WasmFromCDN);
  console.log(wllama)
  console.log(model)
  await wllama.loadModelFromUrl(model);
  console.log(model)
}

async function chat() {
  const input = document.getElementById('input');
  const text = input.value;
  input.value = '';

  messages.push({ role: 'user', content: text + ' /no_think' });
  try {
    const res = await wllama.createChatCompletion({ messages, max_tokens: 512 });
    const reply = res.choices[0].message.content
      .replace(/<think>[\s\S]*?<\/think>/g, '')
      .trim();
    messages.push({ role: 'assistant', content: reply });
    const p = document.createElement('div');
    p.className = 'msg';
    p.textContent = reply;
    document.getElementById('output').appendChild(p);
  } catch (err) {
    messages.pop(); // remove the unanswered user message
    console.error(err);
  }
}


const backend = 'http://127.0.0.1:3000/firstTime'
let reply

async function makeRequest(text) {
  const id = localStorage.getItem('uid')
  if (id == null) {
    const res = await fetch(backend, { method: 'POST', body: text })
    const data = await res.json()
    localStorage.setItem('uid', data.id)
    return data.reply
  } else {
    const res = await fetch(backend, {
      method: 'POST',
      headers: { 'UniqueUID': id },
      body: text
    })
    return await res.text()
  }
}

async function show() {
  const input = document.getElementById('input')
  const text = input.value
  input.value = ''
  reply = await makeRequest(text)
  const p = document.createElement('div')
  p.className = 'msg'
  if (reply === "RoutEm") {
    window.location.href = "loginScreen.html"
  } else {
    p.textContent = reply
  }
  document.getElementById('output').appendChild(p)
}

document.getElementById('input').addEventListener('keydown', e => {
  if (e.key === 'Enter' && sessionStorage.getItem('wentToDownload')) {
    chat()

  } else if (e.key === 'Enter') {
    show()
  }
})

