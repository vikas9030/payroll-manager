import { useRef } from 'react';
import { Download } from 'lucide-react';
import classnames from 'classnames';
import style from './download-pdf-button.module.css';
import { usePrintPdf } from '~/hooks/use-print-pdf';

export function DownloadPdfButton({ className, targetId }: { className?: string; targetId?: string }) {
  const { printElement } = usePrintPdf();

  function handleClick() {
    const el = targetId ? document.getElementById(targetId) : document.querySelector('[data-payslip]') as HTMLElement | null;
    if (el) {
      printElement(el, 'Payslip');
    } else {
      window.print();
    }
  }

  return (
    <button className={classnames(style.root, className)} onClick={handleClick}>
      <Download size={16} /> Download PDF
    </button>
  );
}
