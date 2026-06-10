import { DARK } from "../tokens";

interface PageHeaderProps {
  title: string;
  action?: React.ReactNode;
}

export default function PageHeader({ title, action }: PageHeaderProps) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: "32px",
        paddingBottom: "20px",
        borderBottom: "1.5px solid #e8e7de",
      }}
    >
      <h1
        style={{
          fontFamily: "Instrument Sans, sans-serif",
          fontSize: "26px",
          fontWeight: 700,
          color: DARK,
          margin: 0,
          letterSpacing: "-0.02em",
        }}
      >
        {title}
      </h1>
      {action && <div>{action}</div>}
    </div>
  );
}
