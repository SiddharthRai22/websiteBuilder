import { Coins } from "lucide-react";

export default function CreditIcon({ size = 16, strokeWidth = 2, className = "" }) {
  return (
    <Coins
      size={size}
      strokeWidth={strokeWidth}
      color="#D4A017"
      style={{ color: "#D4A017" }}
      className={`credit-coin-icon ${className}`.trim()}
      aria-hidden="true"
    />
  );
}
