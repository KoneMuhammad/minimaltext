const localModelEndpoint = '/models/local/download'

const localModelTrigger = document.getElementById('local-model-trigger')
const ramDialog = document.getElementById('ram-dialog')
const closeDialogButton = document.getElementById('ram-dialog-close')
const ramOptions = Array.from(document.querySelectorAll('.ram-option'))
const ramStatus = document.getElementById('ram-status')
const button = document.getElementById('local-model-trigger')

let submitting = false

function setRamOptionsDisabled(disabled) {
  ramOptions.forEach(option => {
    option.disabled = disabled
  })
}

function openRamDialog() {
  ramStatus.textContent = ''
  ramStatus.className = 'ram-status'
  button.addEventListener('click', (event) => {
    ramDialog.showModal()
  })
}

function closeRamDialog() {
  ramDialog.close()
}

async function requestLocalModel(ram) {
  if (submitting) return

  submitting = true
  setRamOptionsDisabled(true)
  ramStatus.className = 'ram-status is-pending'
  ramStatus.textContent = `Requesting a model for ${ram} GB of RAM…`

  try {
    const response = await fetch(localModelEndpoint, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'X-Available-RAM': `${ram}GB`
      }
    })

    if (!response.ok) {
      throw new Error(`The local model service returned ${response.status}.`)
    }

    ramStatus.className = 'ram-status is-success'
    ramStatus.textContent = `Your ${ram} GB local-model setup request has been sent.`
  } catch (error) {
    ramStatus.className = 'ram-status is-error'
    ramStatus.textContent = 'We couldn’t start local model setup. Please try again.'
    console.error('Local model setup failed:', error)
  } finally {
    submitting = false
    setRamOptionsDisabled(false)
  }
}

localModelTrigger.addEventListener('click', openRamDialog)
closeDialogButton.addEventListener('click', closeRamDialog)

ramOptions.forEach(option => {
  option.addEventListener('click', () => requestLocalModel(option.dataset.ram))
})
