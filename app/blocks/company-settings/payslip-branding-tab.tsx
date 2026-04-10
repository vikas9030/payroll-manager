import { useState, useRef } from 'react';
import { CheckCircle, Image, RotateCcw } from 'lucide-react';
import classnames from 'classnames';
import style from './payslip-branding-tab.module.css';
import type { PayslipConfig } from '~/data/company-store';
import { DEFAULT_PAYSLIP_CONFIG, getPayslipConfig, updatePayslipConfig } from '~/data/company-store';
import { useCurrentUser } from '~/hooks/use-auth';

/** Derive a numeric company ID from the user context.
 *  The demo company (TechCorp) is id=1. */
function useCompanyId(): number {
  const user = useCurrentUser();
  // Runtime users created by super-admin carry a company id in their id field (> 1000).
  // Built-in demo admin id=1 → company id 1 (TechCorp).
  return user.id === 1 ? 1 : user.id;
}

const COLOR_PRESETS = [
  '#4f46e5', '#7c3aed', '#0ea5e9', '#059669',
  '#dc2626', '#d97706', '#db2777', '#0f766e',
];

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      className={classnames(style.toggle, checked && style.toggleOn)}
      onClick={() => onChange(!checked)}
    >
      <span className={style.toggleThumb} />
    </button>
  );
}

export function PayslipBrandingTab({ className }: { className?: string }) {
  const companyId = useCompanyId();
  const [cfg, setCfg] = useState<PayslipConfig>(() => getPayslipConfig(companyId));
  const [saved, setSaved] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const colorRef = useRef<HTMLInputElement>(null);

  const set = <K extends keyof PayslipConfig>(key: K) => (value: PayslipConfig[K]) => {
    setSaved(false);
    setCfg(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    updatePayslipConfig(companyId, cfg);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleReset = () => {
    setCfg({ ...DEFAULT_PAYSLIP_CONFIG });
    setSaved(false);
  };

  const showLogo = cfg.logoUrl && !logoError;

  return (
    <div className={classnames(style.root, className)}>
      <div className={style.layout}>

        {/* ---- Form Column ---- */}
        <div className={style.formCol}>

          <div className={style.section}>
            <div className={style.sectionTitle}>Header &amp; Identity</div>

            <div className={style.formGroup}>
              <label className={style.label}>Payslip Header Text</label>
              <input
                className={style.input}
                value={cfg.headerText}
                onChange={e => set('headerText')(e.target.value)}
                placeholder="SALARY PAYSLIP"
              />
            </div>

            <div className={style.formGroup}>
              <label className={style.label}>
                Logo URL
                <span className={style.labelHint}>PNG / SVG recommended</span>
              </label>
              <input
                className={style.input}
                value={cfg.logoUrl}
                onChange={e => { setLogoError(false); set('logoUrl')(e.target.value); }}
                placeholder="https://cdn.example.com/logo.png"
              />
              <div className={style.logoPreview}>
                {showLogo ? (
                  <img
                    src={cfg.logoUrl}
                    alt="logo preview"
                    className={style.logoImg}
                    onError={() => setLogoError(true)}
                  />
                ) : (
                  <div className={style.logoPlaceholder}>
                    <Image size={16} />
                    <span>No logo</span>
                  </div>
                )}
                {logoError && (
                  <span className={style.logoError}>Could not load image</span>
                )}
              </div>
            </div>
          </div>

          <div className={style.section}>
            <div className={style.sectionTitle}>Primary Color</div>
            <div className={style.colorPickerWrap} onClick={() => colorRef.current?.click()}>
              <div className={style.colorSwatch} style={{ background: cfg.primaryColor }} />
              <span className={style.colorHex}>{cfg.primaryColor}</span>
              <input
                ref={colorRef}
                type="color"
                className={style.colorInput}
                value={cfg.primaryColor}
                onChange={e => set('primaryColor')(e.target.value)}
              />
            </div>
            <div className={style.presetRow}>
              {COLOR_PRESETS.map(c => (
                <button
                  key={c}
                  type="button"
                  className={classnames(style.presetBtn, cfg.primaryColor === c && style.presetBtnActive)}
                  style={{ background: c }}
                  onClick={() => set('primaryColor')(c)}
                  title={c}
                />
              ))}
            </div>
          </div>

          <div className={style.section}>
            <div className={style.sectionTitle}>Display Options</div>
            <div className={style.toggleRow}>
              <Toggle checked={cfg.showCompanyAddress} onChange={set('showCompanyAddress')} />
              <span className={style.toggleLabel}>Show company address on payslip</span>
            </div>
            <div className={style.toggleRow}>
              <Toggle checked={cfg.showBankDetails} onChange={set('showBankDetails')} />
              <span className={style.toggleLabel}>Show employee bank details</span>
            </div>
          </div>

          <div className={style.section}>
            <div className={style.sectionTitle}>Footer</div>
            <div className={style.formGroup}>
              <label className={style.label}>Signature Text</label>
              <input
                className={style.input}
                value={cfg.signatureText}
                onChange={e => set('signatureText')(e.target.value)}
                placeholder="Authorised Signatory"
              />
            </div>
            <div className={style.formGroup}>
              <label className={style.label}>Footer Text</label>
              <textarea
                className={style.textarea}
                value={cfg.footerText}
                onChange={e => set('footerText')(e.target.value)}
                rows={3}
              />
            </div>
          </div>

          <div className={style.formActions}>
            <button type="button" className={style.resetBtn} onClick={handleReset}>
              <RotateCcw size={13} /> Reset to defaults
            </button>
            <div className={style.saveGroup}>
              {saved && (
                <span className={style.savedBadge}>
                  <CheckCircle size={13} /> Saved
                </span>
              )}
              <button type="button" className={style.saveBtn} onClick={handleSave}>
                Save Branding
              </button>
            </div>
          </div>
        </div>

        {/* ---- Live Preview Column ---- */}
        <div className={style.previewCol}>
          <div className={style.previewTitle}>Live Preview</div>
          <div className={style.payslipPreview}>

            {/* Payslip header */}
            <div className={style.psHeader} style={{ borderTopColor: cfg.primaryColor }}>
              <div className={style.psHeaderTop}>
                <div className={style.psLogoWrap}>
                  {showLogo ? (
                    <img src={cfg.logoUrl} alt="" className={style.psLogoImg} onError={() => setLogoError(true)} />
                  ) : (
                    <div className={style.psLogoFallback} style={{ background: cfg.primaryColor }}>
                      <span style={{ color: 'white', fontWeight: 800, fontSize: 10 }}>PM</span>
                    </div>
                  )}
                </div>
                <div className={style.psCompanyInfo}>
                  <div className={style.psCompanyName}>TechCorp Solutions Pvt Ltd</div>
                  {cfg.showCompanyAddress && (
                    <div className={style.psCompanyAddr}>Mumbai, Maharashtra · GSTIN: 27AAAPL1234C1Z5</div>
                  )}
                </div>
              </div>
              <div className={style.psTitle} style={{ color: cfg.primaryColor }}>
                {cfg.headerText || 'SALARY PAYSLIP'}
              </div>
              <div className={style.psMeta}>
                <span>Month: March 2025</span>
                <span>Employee ID: EMP-001</span>
              </div>
            </div>

            {/* Earnings / Deductions */}
            <div className={style.psBody}>
              <div className={style.psSection}>
                <div className={style.psSectionHead} style={{ background: cfg.primaryColor + '18', borderLeftColor: cfg.primaryColor }}>Earnings</div>
                <div className={style.psLine}><span>Basic Salary</span><span>₹25,000</span></div>
                <div className={style.psLine}><span>HRA</span><span>₹10,000</span></div>
                <div className={style.psLine}><span>Special Allowance</span><span>₹5,000</span></div>
              </div>
              <div className={style.psSection}>
                <div className={style.psSectionHead} style={{ background: '#dc262618', borderLeftColor: '#dc2626' }}>Deductions</div>
                <div className={style.psLine}><span>PF</span><span>₹3,000</span></div>
                <div className={style.psLine}><span>TDS</span><span>₹2,000</span></div>
              </div>
              <div className={style.psNetRow} style={{ borderTopColor: cfg.primaryColor }}>
                <span>Net Pay</span>
                <span style={{ color: cfg.primaryColor }}>₹35,000</span>
              </div>
            </div>

            {/* Bank details */}
            {cfg.showBankDetails && (
              <div className={style.psBankSection}>
                <div className={style.psBankLabel}>Bank Account:</div>
                <div className={style.psBankVal}>HDFC Bank · XXXX XXXX 4321 · IFSC: HDFC0001234</div>
              </div>
            )}

            {/* Footer */}
            <div className={style.psFooter}>
              <div className={style.psSignature}>{cfg.signatureText || 'Authorised Signatory'}</div>
              <div className={style.psFooterText}>{cfg.footerText}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
