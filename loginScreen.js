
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
    setRamOptionsDisabled(true)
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
  ramStatus.className = 'ram-status is-pending'
  ramStatus.textContent = `Requesting a model for ${ram} GB of RAM…`

  let model
  switch (Number(ram)) {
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

  window.location.href = model
}

