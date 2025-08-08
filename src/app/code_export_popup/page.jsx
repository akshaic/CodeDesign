// app/code-export-popup/page.jsx
'use client';

import ExportPopup from '../../components/ExportPopup';

export default function ExportPopupPage() {
  return (
    <div>
      <ExportPopup onClose={() => window.history.back()} />
    </div>
  );
}