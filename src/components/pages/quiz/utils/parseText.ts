export function parseTextWithCodeBlocks(text: string) {
  const parts: Array<{ type: 'text' | 'code'; content: string }> = []
  const regex = /```[\s\S]*?```/g
  let lastIndex = 0
  let match

  while ((match = regex.exec(text)) !== null) {
    // Add text before code block
    if (match.index > lastIndex) {
      parts.push({
        type: 'text',
        content: text.slice(lastIndex, match.index),
      })
    }

    // Add code block (remove the ``` markers)
    const codeContent = match[0].slice(3, -3).trim()
    parts.push({
      type: 'code',
      content: codeContent,
    })

    lastIndex = regex.lastIndex
  }

  // Add remaining text after last code block
  if (lastIndex < text.length) {
    parts.push({
      type: 'text',
      content: text.slice(lastIndex),
    })
  }

  // If no code blocks found, return original text as single part
  if (parts.length === 0) {
    parts.push({
      type: 'text',
      content: text,
    })
  }

  return parts
}
