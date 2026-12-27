/** Veri dosyalarındaki `kod` ve **kalın** işaretlerini çizer. */
export function RichText({ text }: { text: string }) {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*)/).map((part, i) => {
    if (part.startsWith('`')) {
      return (
        <code key={i} className="font-mono text-[0.9em] text-petrol">
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
    return part;
  });
}
