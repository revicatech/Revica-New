import { CREAM, BORDER } from "../tokens";

interface CardProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export default function Card({ children, style }: CardProps) {
  return (
    <div
      style={{
        backgroundColor: CREAM,
        border: `1.5px solid ${BORDER}`,
        borderRadius: "10px",
        padding: "24px",
        ...style,
      }}
    >
      {children}
    </div>
  );
}
