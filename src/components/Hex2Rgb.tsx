import { useMemo, useState } from 'react';

const HEX_FULL_RE = /^#[0-9a-fA-F]{6}$/;

function hexToRgb(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgb(${r}, ${g}, ${b})`;
}

export default function Hex2Rgb() {
  const [value, setValue] = useState<string>('#');

  const { bg, output } = useMemo(() => {
    const full = value.length === 7;           
    const valid = HEX_FULL_RE.test(value);

    if (!full) {
      return { bg: '#2f2f2f', output: '' };
    }

    if (valid) {
      return { bg: value, output: hexToRgb(value) };
    }

    return { bg: '#e74c3c', output: 'Ошибка!' };
  }, [value]);

  return (
    <div className="page" style={{ backgroundColor: bg }}>
      <div className="card">
        <form onSubmit={(e) => e.preventDefault()}>
          <input
            className="hex-input"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="#RRGGBB"
            maxLength={7}           
          />
        </form>
        <div className="result">{output}</div>
      </div>
    </div>
  );
}
