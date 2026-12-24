// Posts are Markdown. Keep the words and drop the marks around them.
const plain = (markdown: string) =>
  markdown
    .replace(/^ *(`{3,}|~{3,}).*$/gm, "") // the lines around a code block
    .replace(/{%.*?%}/g, "") // embedded videos and links
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1") // links and pictures keep their text
    .replace(/^ {0,3}(#{1,6} |> ?|[-*+] |\d+[.)] )/gm, "")
    .replace(/^[ |:-]+$/gm, "") // rules, and the line under a table's header
    .replace(/(\*\*|__|~~|`)(.+?)\1/g, "$2")
    .replace(/(^|[^\w*])\*(\S(?:[^*\n]*\S)?)\*(?!\w)/gm, "$1$2")
    .replace(/[ \t]+/g, " ")
    .replace(/ *\n\s*/g, "\n")
    .trim();

// The paragraphs of a post, as plain text
export const paragraphsOf = (content: string): string[] =>
  content.split(/\n\s*\n/).map(plain).filter(Boolean);

const CHUNK_LENGTH = 1000;

// Cuts a paragraph that is too long, at the last space that fits
const cut = (text: string): string[] => {
  if (text.length <= CHUNK_LENGTH) return [text];
  const space = text.lastIndexOf(" ", CHUNK_LENGTH);
  const end = space > 0 ? space : CHUNK_LENGTH;
  return [text.slice(0, end), ...cut(text.slice(end).trim())];
};

// Joins short paragraphs into chunks of up to 1,000 characters, so each one
// holds a whole idea and is still small enough to match one question.
export const chunksOf = (paragraphs: string[]): string[] => {
  const chunks: string[] = [];
  for (const part of paragraphs.flatMap(cut)) {
    const last = chunks[chunks.length - 1];
    if (last !== undefined && last.length + part.length + 1 <= CHUNK_LENGTH) {
      chunks[chunks.length - 1] = `${last}\n${part}`;
    } else {
      chunks.push(part);
    }
  }
  return chunks;
};
