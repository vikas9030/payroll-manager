import { useState, useRef } from 'react';
import { X, Palette, RotateCcw, CheckCircle, Image, Type, Sidebar } from 'lucide-react';
import classnames from 'classnames';
import style from './company-branding-modal.module.css';
import type { Company, CompanyBranding } from '~/data/company-store';
import { DEFAULT_BRANDING, updateCompanyBranding, getCompanyBranding } from '~/data/company-store';

interface Props {
  company: Company;
  onClose: () => void;
  onSaved?: () => void;
  className?: string;
}

const PRIMARY_PRESETS = [
  '#4f46e5', '#7c3aed', '#0ea5e9', '#059669', '#dc2626', '#d97706', '#db2777', '#0f766e',
];

const ACCENT_PRESETS = [
  '#7c3aed', '#a855f7', '#06b6d4', '#10b981', '#f97316', '#f59e0b', '#ec4899', '#14b8a6',
];

const SIDEBAR_PRESETS = [
  '#0f0e2e', '#0f172a', '#1e1b4b', '#052e16', '#450a0a', '#1c1400', '#0c0a2e', '#18181b',
];

export function CompanyBrandingModal({ company, onClose, onSaved, className }: Props) {
  const [branding, setBranding] = useState<CompanyBranding>(() => getCompanyBranding(company.id));
  const [saved, setSaved] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const primaryRef = useRef<HTMLInputElement>(null);
  const accentRef  = useRef<HTMLInputElement>(null);
  const sidebarRef = useRef<HTMLInputElement>(null);

  const set = (key: keyof CompanyBranding) => (value: string) => {
    setSaved(false);
    setBranding(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    updateCompanyBranding(company.id, branding);
    setSaved(true);
    onSaved?.();
    setTimeout(() => setSaved(false), 2500);
  };

  const handleReset = () => {
    setBranding({ ...DEFAULT_BRANDING });
    setSaved(false);
  };

  const showLogo = branding.logoUrl && !logoError;

  return (
    <div className={style.overlay} onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={classnames(style.modal, className)}>

        {/* Header */}
        <div className={style.header}>
          <div className={style.headerLeft}>
            <div className={style.headerIcon}><Palette size={18} /></div>
            <div>
              <h2 className={style.title}>UI Branding — {company.name}</h2>
              <p className={style.subtitle}>Customise colors, logo and app name for this company's portal</p>
            </div>
          </div>
          <button className={style.closeBtn} onClick={onClose} type="button"><X size={20} /></button>
        </div>

        {/* Body */}
        <div className={style.body}>

          {/* Left: Form */}
          <div className={style.form}>

            {/* App Name */}
            <div className={style.section}>
              <div className={style.sectionTitle}><Type size={12} style={{ display: 'inline', marginRight: 6 }} />App Identity</div>
              <div className={style.formGroup}>
                <label className={style.label}>
                  App / Portal Name
                  <span className={style.labelHint}>shown in sidebar & browser tab</span>
                </label>
                <input
                  className={style.input}
                  value={branding.appName}
                  onChange={e => set('appName')(e.target.value)}
                  placeholder="e.g. TechPay"
                  maxLength={32}
                />
              </div>
              <div className={style.formGroup}>
                <label className={style.label}>
                  Logo URL
                  <span className={style.labelHint}>PNG / SVG recommended</span>
                </label>
                <input
                  className={style.input}
                  value={branding.logoUrl}
                  onChange={e => { setLogoError(false); set('logoUrl')(e.target.value); }}
                  placeholder="https://cdn.example.com/logo.png"
                />
                <div className={style.logoPreview}>
                  {showLogo ? (
                    <img
                      src={branding.logoUrl}
                      alt="logo"
                      className={style.logoImg}
                      onError={() => setLogoError(true)}
                    />
                  ) : (
                    <div className={style.logoPlaceholder}>
                      <Image size={16} />
                    </div>
                  )}
                  {showLogo && <span className={style.resetNote}>Logo preview above</span>}
                  {logoError && <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-danger)' }}>Could not load image from URL</span>}
                </div>
              </div>
            </div>

            {/* Colors */}
            <div className={style.section}>
              <div className={style.sectionTitle}><Palette size={12} style={{ display: 'inline', marginRight: 6 }} />Color Palette</div>

              <div className={style.colorRow}>
                {/* Primary */}
                <div className={style.colorGroup}>
                  <div className={style.colorLabel}>Primary Color</div>
                  <div className={style.colorPickerWrap} onClick={() => primaryRef.current?.click()}>
                    <div className={style.colorSwatch} style={{ background: branding.primaryColor }} />
                    <span className={style.colorHex}>{branding.primaryColor}</span>
                    <input
                      ref={primaryRef}
                      type="color"
                      className={style.colorInput}
                      value={branding.primaryColor}
                      onChange={e => set('primaryColor')(e.target.value)}
                    />
                  </div>
                  <div className={style.presetRow}>
                    <span className={style.presetLabel}>Presets:</span>
                    {PRIMARY_PRESETS.map(c => (
                      <button
                        key={c}
                        type="button"
                        className={classnames(style.presetBtn, branding.primaryColor === c && style.presetBtnActive)}
                        style={{ background: c }}
                        onClick={() => set('primaryColor')(c)}
                        title={c}
                      />
                    ))}
                  </div>
                </div>

                {/* Accent */}
                <div className={style.colorGroup}>
                  <div className={style.colorLabel}>Accent Color</div>
                  <div className={style.colorPickerWrap} onClick={() => accentRef.current?.click()}>
                    <div className={style.colorSwatch} style={{ background: branding.accentColor }} />
                    <span className={style.colorHex}>{branding.accentColor}</span>
                    <input
                      ref={accentRef}
                      type="color"
                      className={style.colorInput}
                      value={branding.accentColor}
                      onChange={e => set('accentColor')(e.target.value)}
                    />
                  </div>
                  <div className={style.presetRow}>
                    <span className={style.presetLabel}>Presets:</span>
                    {ACCENT_PRESETS.map(c => (
                      <button
                        key={c}
                        type="button"
                        className={classnames(style.presetBtn, branding.accentColor === c && style.presetBtnActive)}
                        style={{ background: c }}
                        onClick={() => set('accentColor')(c)}
                        title={c}
                      />
                    ))}
                  </div>
                </div>

                {/* Sidebar */}
                <div className={style.colorGroup}>
                  <div className={style.colorLabel}><Sidebar size={10} style={{ display: 'inline', marginRight: 3 }} />Sidebar BG</div>
                  <div className={style.colorPickerWrap} onClick={() => sidebarRef.current?.click()}>
                    <div className={style.colorSwatch} style={{ background: branding.sidebarColor }} />
                    <span className={style.colorHex}>{branding.sidebarColor}</span>
                    <input
                      ref={sidebarRef}
                      type="color"
                      className={style.colorInput}
                      value={branding.sidebarColor}
                      onChange={e => set('sidebarColor')(e.target.value)}
                    />
                  </div>
                  <div className={style.presetRow}>
                    <span className={style.presetLabel}>Presets:</span>
                    {SIDEBAR_PRESETS.map(c => (
                      <button
                        key={c}
                        type="button"
                        className={classnames(style.presetBtn, branding.sidebarColor === c && style.presetBtnActive)}
                        style={{ background: c }}
                        onClick={() => set('sidebarColor')(c)}
                        title={c}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right: Live Preview */}
          <div className={style.preview}>
            <div className={style.previewTitle}>Live Preview</div>
            <div className={style.previewCard}>
              {/* Mock sidebar */}
              <div className={style.previewSidebar} style={{ background: branding.sidebarColor }}>
                <div className={style.previewLogoRow}>
                  <div
                    className={style.previewLogoBox}
                    style={{ background: `linear-gradient(135deg, ${branding.primaryColor}, ${branding.accentColor})` }}
                  >
                    {showLogo
                      ? <img src={branding.logoUrl} alt="" className={style.previewLogoImg} />
                      : <span style={{ fontSize: 10, fontWeight: 800, color: 'white' }}>{(branding.appName || 'P')[0]}</span>
                    }
                  </div>
                  <span className={style.previewAppName}>{branding.appName || 'PayMaster'}</span>
                </div>
                {['Dashboard', 'Employees', 'Payroll', 'Reports'].map((item, i) => (
                  <div
                    key={item}
                    className={classnames(style.previewNavItem, i === 0 && style.previewNavItemActive)}
                    style={i === 0 ? { background: branding.primaryColor, borderRadius: 6, color: 'white' } : {}}
                  >
                    <div className={classnames(style.previewNavDot, i === 0 && style.previewNavDotActive)} />
                    {item}
                  </div>
                ))}
              </div>

              {/* Mock content area */}
              <div className={style.previewContent}>
                <div className={style.previewHeader}>
                  <span className={style.previewHeaderTitle}>{branding.appName || 'PayMaster'} Dashboard</span>
                  <div className={style.previewHeaderDot} style={{ background: branding.primaryColor }} />
                </div>
                <div className={style.previewKpiRow}>
                  {['Employees', 'Payroll'].map((label, i) => (
                    <div key={label} className={style.previewKpi}>
                      <div className={style.previewKpiLabel}>{label}</div>
                      <div className={style.previewKpiValue} style={{ color: i === 0 ? branding.primaryColor : branding.accentColor }}>
                        {i === 0 ? '142' : '₹9.9L'}
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  className={style.previewBtn}
                  style={{ background: `linear-gradient(135deg, ${branding.primaryColor}, ${branding.accentColor})` }}
                >
                  Run Payroll
                </button>
                <div>
                  <span
                    className={style.previewBadge}
                    style={{ background: branding.primaryColor }}
                  >
                    Active
                  </span>
                </div>
              </div>
            </div>

            <p className={style.resetNote} style={{ marginTop: 'var(--space-2)' }}>
              Branding is applied when the company admin logs in to their portal.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className={style.footer}>
          <div className={style.footerLeft}>
            <button className={style.resetBtn} onClick={handleReset} type="button">
              <RotateCcw size={13} /> Reset to defaults
            </button>
          </div>
          <div className={style.actions}>
            {saved && (
              <span className={style.savedBadge}>
                <CheckCircle size={13} /> Branding saved
              </span>
            )}
            <button type="button" className={classnames(style.btn, style.btnOutline)} onClick={onClose}>Cancel</button>
            <button type="button" className={classnames(style.btn, style.btnPrimary)} onClick={handleSave}>
              Save Branding
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
