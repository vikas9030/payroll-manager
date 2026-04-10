import { Download } from 'lucide-react';
import classnames from 'classnames';
import style from './download-pdf-button.module.css';

export function DownloadPdfButton({ className }: { className?: string }) {
  return <button className={classnames(style.root, className)}><Download size={16} /> Download PDF</button>;
}
