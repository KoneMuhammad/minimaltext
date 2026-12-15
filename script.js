// script.js
const backend = 'http://127.0.0.1:3000'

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
  const reply = await makeRequest(text)
  const p = document.createElement('div')
  p.className = 'msg'
  p.textContent = reply
  document.getElementById('output').appendChild(p)
}

document.getElementById('input').addEventListener('keydown', e => {
  if (e.key === 'Enter') show()
})