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
  if (reply === "RoutEM") {
    window.location.href = "loginScreen.html"
  }
  p.textContent = reply
  document.getElementById('output').appendChild(p)
}

document.getElementById('input').addEventListener('keydown', e => {
  if (e.key === 'Enter') show()
})

// html ui, js code , css styling,
// also browser has port stuff sent to browser,
// for my given ui i take that and read from it
// request should give routEM, at that point i go to the login screen
