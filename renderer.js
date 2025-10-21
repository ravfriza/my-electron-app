const information = document.getElementById("info");
information.innerText = `This app is using Chrome (v${window.electronAPI.chrome()}), Node.js (v${window.electronAPI.node()}), Electron (v${window.electronAPI.electron()}), and OS (${window.electronAPI.os()})`;


const input = document.getElementById("input");
const button = document.getElementById("button");
const btn = document.getElementById('btn')
const filePathElements = document.getElementById('filePath')

btn.addEventListener('click', async () => {
  const filePath = await window.electronAPI.openFile()
  filePathElements.innerText = filePath
})

button.addEventListener('click', () => {
  appendFile(input.value)

  readFile()
})

const readFile = async () => {
    const response = await window.electronAPI.readFile()
    console.log(response);
}

const appendFile = async (content) => {
  const response = await window.electronAPI.appendFile(content)
  console.log(response)
}


readFile();
