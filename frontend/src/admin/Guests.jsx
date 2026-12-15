import { useEffect, useMemo, useState } from 'react';
import readXlsxFile from 'read-excel-file';
import { api } from './api.js';
import Confirm from './Confirm.jsx';
import { invitation } from '../data/invitation.js';

const linkOf = (g) => `${window.location.origin}/?to=${g.slug}`;

const DEFAULT_WA =
  "Assalamu'alaikum Wr. Wb.\n\nKepada Yth. {nama}\n\nKami mengundang Anda ke pernikahan {mempelai}.\nDetail undangan:\n{link}\n\nTerima kasih.";
const fillTemplate = (tpl, g) =>
  tpl
    .replaceAll('{nama}', g.name)
    .replaceAll('{link}', linkOf(g))
    .replaceAll('{mempelai}', `${invitation.groom.nick} & ${invitation.bride.nick}`)
    .replaceAll('{tanggal}', invitation.dateText || '');
const waUrl = (g, tpl) => `https://wa.me/${g.phone || ''}?text=${encodeURIComponent(fillTemplate(tpl, g))}`;
const statusText = (g) => (g.attendance === 'hadir' ? 'Hadir' : g.attendance === 'tidak' ? 'Tidak hadir' : 'Belum konfirmasi');

async function namesFromFile(file) {
  let rows;
  if (/\.csv$|\.txt$/i.test(file.name)) {
    rows = (await file.text()).replace(/^﻿/, '').split(/\r?\n/).map((l) => l.split(/[,;\t]/));
  } else {
    rows = await readXlsxFile(file); // sheet pertama
  }
  // kolom A = nama, kolom B (opsional) = nomor WhatsApp
  const names = rows
    .map((r) => ({ name: String(r[0] ?? '').trim(), phone: String(r[1] ?? '').trim() }))
    .filter((r) => r.name);
  if (names.length && /^(nama|name|tamu)/i.test(names[0].name)) names.shift(); // buang header
  return names;
}

export default function Guests() {
  const [list, setList] = useState([]);
  const [q, setQ] = useState('');
  const [name, setName] = useState('');
  const [msg, setMsg] = useState('');
  const [copied, setCopied] = useState(null);
  const [sort, setSort] = useState('none'); // none | asc | desc
  const [edit, setEdit] = useState(null);
  const [warn, setWarn] = useState(null);
  const [waTpl, setWaTpl] = useState(DEFAULT_WA);
  const [tplDraft, setTplDraft] = useState(DEFAULT_WA);
  const [tplMsg, setTplMsg] = useState('');

  useEffect(() => {
    api('/admin/settings').then((j) => {
      const t = j.data?.waTemplate || DEFAULT_WA;
      setWaTpl(t);
      setTplDraft(t);
    }).catch(() => {});
  }, []);

  const load = () => api('/admin/guests').then((j) => setList(j.data)).catch((e) => setMsg(e.message));
  useEffect(() => { load(); }, []);

  const add = async (names) => {
    setMsg('');
    try {
      const j = await api('/admin/guests', { method: 'POST', body: { names } });
      setList(j.data);
      setMsg(`${j.added} tamu ditambahkan${j.skipped ? `, ${j.skipped} dilewati (nama sudah ada)` : ''}.`);
    } catch (e) {
      setMsg(e.message);
    }
  };

  const onFile = async (e) => {
    const f = e.target.files[0];
    e.target.value = '';
    if (!f) return;
    try {
      const names = await namesFromFile(f);
      if (!names.length) return setMsg('Tidak ada nama di kolom A file tersebut.');
      await add(names);
    } catch {
      setMsg('Gagal membaca file. Gunakan .xlsx atau .csv dengan nama di kolom pertama.');
    }
  };

  const remove = (g) =>
    setWarn({
      title: 'Hapus tamu ini?',
      text: `"${g.name}" akan dihapus dan link undangannya tidak akan berlaku lagi. Tindakan ini tidak bisa dibatalkan.`,
      label: 'Ya, hapus',
      run: async () => { try { await api(`/admin/guests/${g.id}`, { method: 'DELETE' }); load(); } catch (e) { setMsg(e.message); } },
    });
  const saveEdit = async (e) => {
    e.preventDefault();
    if (!edit.name.trim()) return;
    try {
      await api(`/admin/guests/${edit.id}`, { method: 'PUT', body: { name: edit.name, phone: edit.phone, note: edit.note } });
      setEdit(null);
      load();
    } catch (err) {
      setMsg(err.message);
    }
  };
  const saveTpl = async () => {
    try {
      await api('/admin/settings', { method: 'PUT', body: { waTemplate: tplDraft } });
      setWaTpl(tplDraft);
      setTplMsg('Pesan disimpan.');
    } catch (err) {
      setTplMsg(err.message);
    }
    setTimeout(() => setTplMsg(''), 2500);
  };
  const removeAll = () =>
    setWarn({
      title: `Hapus SEMUA tamu (${list.length})?`,
      text: 'Seluruh daftar tamu dan semua link undangan akan dihapus permanen. Pastikan Anda sudah mengunduh Excel sebagai cadangan. Tindakan ini tidak bisa dibatalkan.',
      label: 'Hapus semua',
      needType: 'HAPUS',
      run: async () => { try { await api('/admin/guests', { method: 'DELETE' }); load(); } catch (e) { setMsg(e.message); } },
    });

  const copy = (g) => {
    navigator.clipboard?.writeText(linkOf(g));
    setCopied(g.id);
    setTimeout(() => setCopied(null), 1500);
  };
  const wa = (g) => window.open(waUrl(g, waTpl), '_blank');

  const exportXlsx = async () => {
    const schema = [
      { column: 'No', type: Number, width: 6, value: (r) => r.no },
      { column: 'Nama Undangan', type: String, width: 38, value: (r) => r.name },
      { column: 'No. WhatsApp', type: String, width: 18, value: (r) => r.phone },
      { column: 'Link Undangan', type: String, width: 60, value: (r) => r.link },
      { column: 'Kehadiran', type: String, width: 18, value: (r) => r.status },
    ];
    const rows = shown.map((g, i) => ({ no: i + 1, name: g.name, phone: g.phone || '', link: linkOf(g), status: statusText(g) }));
    const { default: writeXlsxFile } = await import('write-excel-file');
    await writeXlsxFile(rows, { schema, fileName: 'daftar-tamu-undangan.xlsx', headerStyle: { fontWeight: 'bold', backgroundColor: '#dfe6f3' } });
  };

  const shown = useMemo(() => {
    const term = q.trim().toLowerCase();
    let digits = term.replace(/\D/g, '');
    if (digits.startsWith('0')) digits = '62' + digits.slice(1); // 08xx -> 628xx, seperti penyimpanan
    const out = list.filter((g) => !term || g.name.toLowerCase().includes(term) || (digits && (g.phone || '').includes(digits)));
    if (sort !== 'none') out.sort((a, b) => a.name.localeCompare(b.name, 'id', { sensitivity: 'base' }) * (sort === 'asc' ? 1 : -1));
    return out;
  }, [list, q, sort]);
  const hadir = list.filter((g) => g.attendance === 'hadir').length;
  const tidak = list.filter((g) => g.attendance === 'tidak').length;

  return (
    <>
      <div className="ad-stats">
        <div><b>{list.length}</b><span>Total tamu</span></div>
        <div><b>{hadir}</b><span>Hadir</span></div>
        <div><b>{tidak}</b><span>Tidak hadir</span></div>
        <div><b>{list.length - hadir - tidak}</b><span>Belum konfirmasi</span></div>
      </div>

      <div className="ad-card">
        <h3>Tambah Tamu</h3>
        <form className="ad-row" onSubmit={(e) => { e.preventDefault(); if (name.trim()) { add([name]); setName(''); } }}>
          <input placeholder="Nama tamu" value={name} onChange={(e) => setName(e.target.value)} />
          <button className="ad-btn">Tambah</button>
        </form>
        <p className="ad-hint">Atau upload Excel (.xlsx) / CSV: nama tamu di <b>kolom A</b>, nomor WhatsApp (opsional) di <b>kolom B</b>, satu tamu per baris (baris header "Nama" otomatis dilewati).</p>
        <label className="ad-btn ghost">
          ⬆ Upload Excel
          <input type="file" accept=".xlsx,.csv,.txt" hidden onChange={onFile} />
        </label>
        {msg && <p className="ad-msg">{msg}</p>}
      </div>

      <div className="ad-card">
        <h3>Pesan Awal WhatsApp</h3>
        <p className="ad-hint">
          Dipakai saat tombol WhatsApp ditekan. Gunakan <code>{'{nama}'}</code>, <code>{'{link}'}</code>, <code>{'{mempelai}'}</code>, <code>{'{tanggal}'}</code> — otomatis diganti per tamu.
        </p>
        <textarea rows={7} value={tplDraft} onChange={(e) => setTplDraft(e.target.value)} />
        <div className="ad-row">
          <button className="ad-btn sm" onClick={saveTpl} disabled={tplDraft === waTpl}>Simpan pesan</button>
          <button className="ad-btn ghost sm" onClick={() => setTplDraft(DEFAULT_WA)}>Kembalikan bawaan</button>
          {tplMsg && <span className="ad-msg">{tplMsg}</span>}
        </div>
      </div>

      <div className="ad-card">
        <div className="ad-row between">
          <h3>Daftar Tamu {shown.length !== list.length && <small>({shown.length} dari {list.length})</small>}</h3>
          <div className="ad-row">
            <button className="ad-btn sm" onClick={exportXlsx} disabled={!list.length}>⬇ Unduh Excel</button>
            <button className="ad-btn danger sm" onClick={removeAll} disabled={!list.length}>Hapus semua</button>
          </div>
        </div>
        <div className="ad-row">
          <input placeholder="Cari nama atau nomor…" value={q} onChange={(e) => setQ(e.target.value)} />
          <select className="ad-select" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Urutkan">
            <option value="none">Urutan input</option>
            <option value="asc">Nama A → Z</option>
            <option value="desc">Nama Z → A</option>
          </select>
        </div>
        <div className="ad-list">
          {shown.map((g) => (
            <div className="ad-item" key={g.id}>
              <div className="grow">
                <b>{g.name}</b>
                <small className="ad-phone">{g.phone ? `📱 +${g.phone}` : 'Belum ada nomor WA'}{g.note ? ` · ${g.note}` : ''}</small>
                <small className="ad-link">{linkOf(g)}</small>
                <span className={`tag ${g.attendance || ''}`}>{g.attendance === 'hadir' ? 'Hadir' : g.attendance === 'tidak' ? 'Tidak hadir' : 'Belum konfirmasi'}</span>
              </div>
              <div className="ad-actions">
                <button className="ad-btn sm" onClick={() => copy(g)}>{copied === g.id ? 'Tersalin ✓' : 'Salin link'}</button>
                <button className="ad-btn sm wa" onClick={() => wa(g)}>WhatsApp</button>
                <button className="ad-btn ghost sm" onClick={() => setEdit({ ...g, phone: g.phone || '', note: g.note || '' })}>Edit</button>
                <button className="ad-btn danger sm" onClick={() => remove(g)}>Hapus</button>
              </div>
            </div>
          ))}
          {!shown.length && <p className="ad-hint">{list.length ? 'Tidak ada tamu yang cocok.' : 'Belum ada tamu.'}</p>}
        </div>
      </div>

      <Confirm key={warn ? warn.title : 'none'} warn={warn} onClose={() => setWarn(null)} />

      {edit && (
        <div className="ad-modal" onMouseDown={(e) => e.target === e.currentTarget && setEdit(null)}>
          <form className="ad-modal-card" onSubmit={saveEdit}>
            <h3>Edit Tamu</h3>
            <div className="ad-field">
              <label>Nama</label>
              <input value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} maxLength={80} autoFocus required />
            </div>
            <div className="ad-field">
              <label>No. WhatsApp</label>
              <input value={edit.phone} onChange={(e) => setEdit({ ...edit, phone: e.target.value })} placeholder="08123456789 atau 628123456789" inputMode="tel" />
              <small className="ad-hint">Jika diisi, tombol WhatsApp langsung membuka chat ke nomor ini.</small>
            </div>
            <div className="ad-field">
              <label>Catatan</label>
              <input value={edit.note} onChange={(e) => setEdit({ ...edit, note: e.target.value })} placeholder="Mis. keluarga, teman kantor" maxLength={300} />
            </div>
            <div className="ad-field">
              <label>Link undangan (tetap, tidak berubah)</label>
              <input value={linkOf(edit)} readOnly />
            </div>
            <div className="ad-row end">
              <button type="button" className="ad-btn ghost" onClick={() => setEdit(null)}>Batal</button>
              <button className="ad-btn">Simpan</button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
