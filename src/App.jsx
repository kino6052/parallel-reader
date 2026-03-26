import { useState, useCallback } from "react";

const SAMPLE_DATA = [
  [
    [
      "子曰：「學而時習之，不亦說乎？」",
      "孔子说：「学了知识，经常复习，不是很愉快吗？」",
      "Confucius said: \u201cIs it not a pleasure to learn and practice what you have learned?\u201d",
    ],
    [
      "有朋自遠方來，不亦樂乎？",
      "有朋友从远方来拜访，不是很快乐吗？",
      "Is it not a joy when friends come from afar?",
    ],
    [
      "人不知而不慍，不亦君子乎？」",
      "别人不了解自己，但自己不生气，这不是君子的表现吗？",
      "Is it not the mark of a gentleman to feel no resentment when others do not recognize you?",
    ],
  ],
  [
    [
      "有子曰：「其為人也孝弟，而好犯上者，鮮矣；",
      "有子说：「一个人孝顺父母、尊重兄长，却喜欢冒犯上级的，很少见；",
      "You Zi said: \u201cA person who is filial and respectful to elders, yet fond of offending superiors, is rare.",
    ],
    [
      "不好犯上，而好作亂者，未之有也。",
      "不喜欢冒犯上级，却喜欢作乱的，从来没有过。",
      "One who does not offend superiors yet stirs up trouble has never existed.",
    ],
    [
      "君子務本，本立而道生。",
      "君子专注于根本，根本确立了，道义就自然产生了。",
      "The gentleman devotes himself to the root; once the root is established, the way naturally grows.",
    ],
    [
      "孝弟也者，其為仁之本與！」",
      "孝顺父母、尊重兄长，这就是仁的根本吧！",
      "Filial piety and brotherly respect — these are the very root of humaneness!",
    ],
  ],
  [
    [
      "子曰：「巧言令色，鮮矣仁。」",
      "孔子说：「花言巧语、满脸堆笑的人，很少有仁德。」",
      "Confucius said: \u201cClever words and an ingratiating manner are seldom associated with true virtue.\u201d",
    ],
  ],
];

const COLOR_PALETTE = [
  { bg: "#EEEDFE", border: "#AFA9EC", text: "#3C3489", hover: "#CECBF6" },
  { bg: "#E1F5EE", border: "#5DCAA5", text: "#085041", hover: "#9FE1CB" },
  { bg: "#FAECE7", border: "#F0997B", text: "#712B13", hover: "#F5C4B3" },
  { bg: "#FBEAF0", border: "#ED93B1", text: "#72243E", hover: "#F4C0D1" },
  { bg: "#E6F1FB", border: "#85B7EB", text: "#0C447C", hover: "#B5D4F4" },
  { bg: "#EAF3DE", border: "#97C459", text: "#27500A", hover: "#C0DD97" },
  { bg: "#FAEEDA", border: "#EF9F27", text: "#633806", hover: "#FAC775" },
  { bg: "#FCEBEB", border: "#F09595", text: "#791F1F", hover: "#F7C1C1" },
];

const COLUMN_LABELS = ["原文", "简化", "English"];
const COLUMN_SUBTITLES = ["Classical Chinese", "Simplified", "Translation"];

function SVOChip({ text, color, isHovered, onHover, onLeave, isChinese }) {
  return (
    <span
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      style={{
        display: "inline",
        backgroundColor: isHovered ? color.hover : color.bg,
        border: `1.5px solid ${isHovered ? color.border : "transparent"}`,
        borderRadius: "4px",
        padding: "2px 5px",
        marginRight: "4px",
        marginBottom: "4px",
        cursor: "default",
        transition: "background-color 0.15s, border-color 0.15s",
        fontFamily: isChinese
          ? "'Noto Serif SC', 'Source Han Serif CN', serif"
          : "'Lora', Georgia, serif",
        fontSize: isChinese ? "17px" : "15px",
        lineHeight: "1.85",
        color: isHovered ? color.text : "var(--color-text-primary)",
        fontWeight: isHovered ? "500" : "400",
      }}
    >
      {text}
    </span>
  );
}

function ParagraphRow({ paragraph, paraIndex }) {
  const [hoveredSVO, setHoveredSVO] = useState(null);

  const handleHover = useCallback((svoIndex) => setHoveredSVO(svoIndex), []);
  const handleLeave = useCallback(() => setHoveredSVO(null), []);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr 1fr",
        gap: "0",
        borderBottom: "0.5px solid var(--color-border-tertiary)",
      }}
    >
      {[0, 1, 2].map((colIdx) => (
        <div
          key={colIdx}
          style={{
            padding: "20px 22px",
            borderRight:
              colIdx < 2 ? "0.5px solid var(--color-border-tertiary)" : "none",
          }}
        >
          <div style={{ lineHeight: "2" }}>
            {paragraph.map((svo, svoIdx) => {
              const color = COLOR_PALETTE[svoIdx % COLOR_PALETTE.length];
              const isHovered = hoveredSVO === svoIdx;
              const isChinese = colIdx < 2;
              return (
                <SVOChip
                  key={svoIdx}
                  text={svo[colIdx]}
                  color={color}
                  isHovered={isHovered}
                  onHover={() => handleHover(svoIdx)}
                  onLeave={handleLeave}
                  isChinese={isChinese}
                />
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

function Legend({ maxSVOs }) {
  return (
    <div
      style={{
        display: "flex",
        gap: "8px",
        flexWrap: "wrap",
        padding: "12px 22px",
        borderBottom: "0.5px solid var(--color-border-tertiary)",
        backgroundColor: "var(--color-background-secondary)",
      }}
    >
      <span
        style={{
          fontSize: "12px",
          color: "var(--color-text-secondary)",
          marginRight: "4px",
          lineHeight: "22px",
        }}
      >
        SVO units:
      </span>
      {Array.from(
        { length: Math.min(maxSVOs, COLOR_PALETTE.length) },
        (_, i) => (
          <span
            key={i}
            style={{
              fontSize: "12px",
              padding: "2px 10px",
              borderRadius: "4px",
              backgroundColor: COLOR_PALETTE[i].bg,
              border: `1.5px solid ${COLOR_PALETTE[i].border}`,
              color: COLOR_PALETTE[i].text,
              fontWeight: "500",
            }}
          >
            {i + 1}
          </span>
        ),
      )}
      <span
        style={{
          fontSize: "12px",
          color: "var(--color-text-tertiary)",
          marginLeft: "6px",
          lineHeight: "22px",
        }}
      >
        — hover to highlight across all three versions
      </span>
    </div>
  );
}

function JsonInput({ onLoad }) {
  const [raw, setRaw] = useState("");
  const [error, setError] = useState("");

  const handleLoad = () => {
    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) throw new Error("Must be a JSON array");
      onLoad(parsed);
      setError("");
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div style={{ padding: "24px 22px" }}>
      <p
        style={{
          fontSize: "13px",
          color: "var(--color-text-secondary)",
          marginBottom: "10px",
        }}
      >
        Paste your SVO JSON array below, then click Load.
      </p>
      <textarea
        value={raw}
        onChange={(e) => setRaw(e.target.value)}
        placeholder='[[ ["原句", "简化句", "English"] ]]'
        style={{
          width: "100%",
          height: "120px",
          fontFamily: "var(--font-mono)",
          fontSize: "12px",
          padding: "10px",
          borderRadius: "var(--border-radius-md)",
          border: "0.5px solid var(--color-border-secondary)",
          background: "var(--color-background-secondary)",
          color: "var(--color-text-primary)",
          resize: "vertical",
          boxSizing: "border-box",
        }}
      />
      {error && (
        <p
          style={{
            fontSize: "12px",
            color: "var(--color-text-danger)",
            marginTop: "6px",
          }}
        >
          {error}
        </p>
      )}
      <div style={{ display: "flex", gap: "8px", marginTop: "10px" }}>
        <button
          onClick={handleLoad}
          style={{ padding: "6px 16px", fontSize: "13px" }}
        >
          Load JSON ↗
        </button>
        <button
          onClick={() => onLoad(SAMPLE_DATA)}
          style={{ padding: "6px 16px", fontSize: "13px" }}
        >
          Load sample (《论语》)
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [data, setData] = useState(SAMPLE_DATA);
  const [showInput, setShowInput] = useState(false);

  const maxSVOs = Math.max(...data.map((p) => p.length));

  return (
    <div
      style={{
        fontFamily: "var(--font-sans)",
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "0 0 40px",
      }}
    >
      <link
        href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;1,400&family=Noto+Serif+SC:wght@400;500&display=swap"
        rel="stylesheet"
      />

      <div
        style={{
          padding: "28px 22px 0",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          marginBottom: "4px",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: "22px",
              fontWeight: "500",
              margin: "0 0 4px",
              color: "var(--color-text-primary)",
            }}
          >
            Parallel Reader
          </h1>
          <p
            style={{
              fontSize: "13px",
              color: "var(--color-text-secondary)",
              margin: 0,
            }}
          >
            Chinese · Simplified · English — hover any unit to highlight across
            all columns
          </p>
        </div>
        <button
          onClick={() => setShowInput((v) => !v)}
          style={{ fontSize: "13px", padding: "6px 14px", flexShrink: 0 }}
        >
          {showInput ? "Hide input" : "Load JSON"}
        </button>
      </div>

      {showInput && (
        <div
          style={{
            borderTop: "0.5px solid var(--color-border-tertiary)",
            marginTop: "16px",
          }}
        >
          <JsonInput
            onLoad={(d) => {
              setData(d);
              setShowInput(false);
            }}
          />
        </div>
      )}

      <div
        style={{
          border: "0.5px solid var(--color-border-tertiary)",
          borderRadius: "var(--border-radius-lg)",
          overflow: "hidden",
          marginTop: "20px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            backgroundColor: "var(--color-background-secondary)",
            borderBottom: "0.5px solid var(--color-border-tertiary)",
          }}
        >
          {COLUMN_LABELS.map((label, i) => (
            <div
              key={i}
              style={{
                padding: "12px 22px",
                borderRight:
                  i < 2 ? "0.5px solid var(--color-border-tertiary)" : "none",
              }}
            >
              <div
                style={{
                  fontSize: "16px",
                  fontWeight: "500",
                  color: "var(--color-text-primary)",
                }}
              >
                {label}
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "var(--color-text-secondary)",
                  marginTop: "1px",
                }}
              >
                {COLUMN_SUBTITLES[i]}
              </div>
            </div>
          ))}
        </div>

        <Legend maxSVOs={maxSVOs} />

        {data.map((paragraph, paraIdx) => (
          <ParagraphRow
            key={paraIdx}
            paragraph={paragraph}
            paraIndex={paraIdx}
          />
        ))}
      </div>

      <p
        style={{
          fontSize: "12px",
          color: "var(--color-text-tertiary)",
          marginTop: "12px",
          textAlign: "center",
        }}
      >
        Each color corresponds to one SVO unit. Units are numbered 1–{maxSVOs}{" "}
        within each paragraph.
      </p>
    </div>
  );
}
