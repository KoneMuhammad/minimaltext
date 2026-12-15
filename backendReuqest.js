const backend = 'http://127.0.0.1:3000'

async function makeRequest() {
  const id = localStorage.getItem('uid')
  if (id == null) {
    const res = await fetch(backend)
    const data = await res.json()
    localStorage.setItem('uid', data.id)
    return data.reply
  } else {
    const res = await fetch(backend, {
      headers: { 'UniqueUID': id }
    })
    return await res.text()
  }
}



async function show() {
  document.getElementById('output').textContent = await makeRequest()
}