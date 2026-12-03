// One quiet line under the send button of every request form (2026-12-03):
// what travels with a request. One sentence, true for every visitor, so it
// never depends on what the browser answered (lib/visitorContext.js decides).
export default function FormVisitNote({ style }) {
  return (
    <p
      style={{
        flexBasis: "100%",
        fontFamily: "var(--gy-font-ui)",
        fontSize: 11.5,
        lineHeight: 1.5,
        color: "rgba(248, 245, 240, 0.6)",
        margin: "6px 0 0",
        hyphens: "manual",
        ...style,
      }}
    >
      The pages and yachts you viewed travel with your request, unless you declined.{" "}
      <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" style={{ color: "inherit", textDecoration: "underline" }}>
        Privacy Policy
      </a>
    </p>
  );
}
