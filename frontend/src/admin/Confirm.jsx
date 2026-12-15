import { useState } from 'react';

// Pop up peringatan sebelum menghapus. warn = { title, text, label, needType?, run }
export default function Confirm({ warn, onClose }) {
  const [typed, setTyped] = useState('');
  if (!warn) return null;
  const blocked = warn.needType ? typed.trim().toUpperCase() !== warn.needType : false;
  const go = async () => {
    onClose();
    await warn.run();
  };
  return (
    <div className="ad-modal" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="ad-modal-card warn" role="alertdialog" aria-modal="true">
        <div className="ad-warn-icon">⚠</div>
        <h3>{warn.title}</h3>
        <p className="ad-hint">{warn.text}</p>
        {warn.needType && (
          <div className="ad-field">
            <label>Ketik <b>{warn.needType}</b> untuk melanjutkan</label>
            <input value={typed} onChange={(e) => setTyped(e.target.value)} autoFocus />
          </div>
        )}
        <div className="ad-row end">
          <button className="ad-btn ghost" onClick={onClose}>Batal</button>
          <button className="ad-btn danger solid" onClick={go} disabled={blocked}>{warn.label}</button>
        </div>
      </div>
    </div>
  );
}
