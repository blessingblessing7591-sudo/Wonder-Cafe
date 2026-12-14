import { Minus, Plus } from "lucide-react";

interface QuantityControlProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
}

export function QuantityControl({ value, onChange, min = 1 }: QuantityControlProps) {
  return (
    <div className="inline-flex items-center border border-gold/70 bg-cream">
      <button
        type="button"
        className="flex h-10 w-10 items-center justify-center text-brown transition hover:bg-gold/20"
        onClick={() => onChange(Math.max(min, value - 1))}
        aria-label="Decrease quantity"
      >
        <Minus size={16} />
      </button>
      <span className="min-w-10 text-center font-logo text-sm tracking-widest">{value}</span>
      <button
        type="button"
        className="flex h-10 w-10 items-center justify-center text-brown transition hover:bg-gold/20"
        onClick={() => onChange(value + 1)}
        aria-label="Increase quantity"
      >
        <Plus size={16} />
      </button>
    </div>
  );
}
