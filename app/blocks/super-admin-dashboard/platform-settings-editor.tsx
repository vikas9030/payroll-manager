import { useState, useEffect } from 'react';
import { Settings, CheckCircle, Loader } from 'lucide-react';
import classnames from 'classnames';
import style from './platform-settings-editor.module.css';
import { getPlatformSettings, updatePlatformSettings } from '~/services/company.service';

export function PlatformSettingsEditor({ className }: { className?: string }) {
  const [appName, setAppName] = useState('PayMaster');
  const [logoUrl, setLogoUrl] = useState('');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    getPlatformSettings().then(s => {
      setAppName(s.app_name);
      setLogoUrl(s.logo_url);
    }).catch(() => {});
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setSaved(false);
    try {
      await updatePlatformSettings({ app_name: appName, logo_url: logoUrl });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (e) { console.error(e); }
    finally { setSaving(false); }
  };

  return (
    <div className={classnames(style.root, className)}>
      <div className={style.header}>
        <div className={style.headerIcon}><Settings size={18} color="var(--color-primary)" /></div>
        <div>
          <div className={style.title}>Platform Settings</div>
          <div className={style.subtitle}>Customize the login page app name and logo for the entire platform</div>
        </div>
      </div>
      <div className={style.form}>
        <div className={style.formGroup}>
          <label className={style.label}>Platform Name</label>
          <input
            className={style.input}
            value={appName}
            onChange={e => setAppName(e.target.value)}
            placeholder="PayMaster"
            maxLength={40}
          />
        </div>
        <div className={style.formGroup}>
          <label className={style.label}>Logo URL</label>
          <input
            className={style.input}
            value={logoUrl}
            onChange={e => { setLogoUrl(e.target.value); setLogoError(false); }}
            placeholder="https://cdn.example.com/logo.png"
          />
          {logoUrl && !logoError && (
            <div className={style.logoPreview}>
              <img src={logoUrl} alt="Platform logo" className={style.logoImg} onError={() => setLogoError(true)} />
            </div>
          )}
        </div>
        <div className={style.actions}>
          {saved && (
            <span className={style.savedBadge}>
              <CheckCircle size={13} /> Settings saved
            </span>
          )}
          <button className={classnames(style.btn, style.btnPrimary)} onClick={handleSave} disabled={saving}>
            {saving ? <Loader size={14} /> : null}
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
      </div>
    </div>
  );
}
