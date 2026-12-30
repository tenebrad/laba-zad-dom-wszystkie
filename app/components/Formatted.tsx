// Proste formatowanie odpowiedzi: „## Nagłówek” i „**pogrubienie**”. Reszta zostaje zwykłym tekstem.
export default function Formatted({ text }: { text: string }) {
  return text.split(/^(#{1,4} .*(?:\n|$))\n*/m).map((block, index) => {
    if (/^#{1,4} /.test(block)) return <h3 key={index}>{block.replace(/^#+ |\*\*/g, "").trim()}</h3>;
    return (
      <span key={index}>
        {block
          .split(/\*\*([^*\n]+)\*\*/)
          .map((piece, place) => (place % 2 ? <strong key={place}>{piece}</strong> : piece))}
      </span>
    );
  });
}
