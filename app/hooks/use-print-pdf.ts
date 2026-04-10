/**
 * Triggers a browser print dialog scoped to a specific DOM element.
 * Users can choose "Save as PDF" in the print dialog.
 */
export function usePrintPdf() {
  function printElement(element: HTMLElement, title: string) {
    const printWindow = window.open('', '_blank', 'width=900,height=700');
    if (!printWindow) return;

    // Collect all stylesheets from the current document
    const styleLinks = Array.from(document.querySelectorAll('link[rel="stylesheet"]'))
      .map((link) => link.outerHTML)
      .join('\n');

    const styleBlocks = Array.from(document.querySelectorAll('style'))
      .map((s) => `<style>${s.innerHTML}</style>`)
      .join('\n');

    printWindow.document.write(`
      <!DOCTYPE html>
      <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <title>${title}</title>
          ${styleLinks}
          ${styleBlocks}
          <style>
            * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
            body { margin: 0; padding: 24px; font-family: 'Plus Jakarta Sans', sans-serif; background: #fff; }
            @media print { body { padding: 0; } }
          </style>
        </head>
        <body>${element.outerHTML}</body>
      </html>
    `);
    printWindow.document.close();
    printWindow.focus();
    // Small delay so styles are applied before print dialog
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 500);
  }

  return { printElement };
}
