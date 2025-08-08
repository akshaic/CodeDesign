// app/page.jsx
'use client';

import { useState } from 'react';
import styles from '../../styles/Home.module.css';
import ExportPopup from '../../components/ExportPopup';

export default function Home() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const handleOpenPopup = () => setIsPopupOpen(true);
  const handleClosePopup = () => setIsPopupOpen(false);

  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <button className={styles.button} onClick={handleOpenPopup}>
          EXPORT CODE
        </button>

        {isPopupOpen && <ExportPopup onClose={handleClosePopup} />}
      </main>
    </div>
  );
}