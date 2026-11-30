import "./Balloon.css";

export function Balloon({ children }: { children: React.ReactNode }) {
  return <div className="balloon">{children}</div>;
}
