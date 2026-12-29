export default function RichInlineText({ text }) {
  if (typeof text !== 'string') return text ?? null;

  const tokens = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  if (tokens.length === 1) return text;

  return tokens.map((token, idx) => {
    if (!token) return null;
    if (token.startsWith('`') && token.endsWith('`') && token.length >= 2) {
      return (
        <code key={idx} className="inline-code">
          {token.slice(1, -1)}
        </code>
      );
    }
    if (token.startsWith('**') && token.endsWith('**') && token.length >= 4) {
      return <strong key={idx}>{token.slice(2, -2)}</strong>;
    }
    return token;
  });
}
