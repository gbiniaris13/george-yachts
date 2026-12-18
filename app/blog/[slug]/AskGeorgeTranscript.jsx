/**
 * Ask George, the full words of the episode (George, 18/12/2026). Closed by
 * default under the interview, for the reader who wants every word, and for
 * the engines that read text and not sound. Server-rendered, so the words are
 * in the page's HTML.
 */
export default function AskGeorgeTranscript({ lines }) {
  return (
    <details className="gy-transcript" style={{ margin: "56px 0 0", borderTop: "1px solid rgba(218,161,16,0.22)", paddingTop: 24 }}>
      <summary
        style={{
          cursor: "pointer",
          fontFamily: "var(--gy-font-ui)",
          fontSize: "10px",
          fontWeight: 500,
          letterSpacing: "0.32em",
          textTransform: "uppercase",
          color: "#DAA110",
        }}
      >
        Read the full transcript
      </summary>
      <div style={{ marginTop: 28 }}>
        {lines.map(([who, text], i) => (
          <p
            key={i}
            style={{
              fontSize: 16,
              lineHeight: 1.8,
              margin: "0 0 18px",
              color: who === "g" ? "rgba(248,245,240,0.72)" : "rgba(248,245,240,0.5)",
              fontStyle: who === "n" ? "italic" : "normal",
            }}
          >
            {who === "q" && <strong style={{ fontWeight: 500, color: "rgba(248,245,240,0.6)" }}>Question (AI voice): </strong>}
            {who === "g" && <strong style={{ fontWeight: 500, color: "#DAA110" }}>George P. Biniaris: </strong>}
            {text}
          </p>
        ))}
      </div>
    </details>
  );
}
