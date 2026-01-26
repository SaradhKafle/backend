import fs from 'fs/promises'

const filename = 'output.txt'

async function runFileOperations() {
  try {
    const now = new Date()

    const content = `
Name: Saradh Kafle
Date: ${now.toLocaleDateString()}
Time: ${now.toLocaleTimeString()}
`

    await fs.writeFile(filename, content)

    const fileData = await fs.readFile(filename, 'utf8')

    console.log("File contents:")
    console.log(fileData)
  } catch (error) {
    console.error("Error during file operations:", error)
  }
}

runFileOperations()