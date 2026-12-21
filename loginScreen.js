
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
ramOptions.forEach(option => {
  option.addEventListener('click', () => {
    requestLocalModel(option.dataset.ram)
  })
})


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
  setRamOptionsDisabled(true)
  ramStatus.className = 'ram-status is-pending'
  ramStatus.textContent = `Requesting a model for ${ram} GB of RAM…`

  sessionStorage.setItem('wentToDownload', true)
  window.location.href = `index.html?ramCount=${ram}`;
}
openRamDialog()
