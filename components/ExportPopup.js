// components/ExportPopup.js
import { useState } from 'react';
import styles from '../styles/ExportPopup.module.css';
import Image from 'next/image';

export default function ExportPopup({ onClose }) {
  const [activeTab, setActiveTab] = useState('html'); // 'html' or 'nextjs'
  const [options, setOptions] = useState({
    includeAssets: true,
    includeCustomCode: true,
    useAppDirectory: true,
  });

  const handleOptionChange = (option) => {
    setOptions({
      ...options,
      [option]: !options[option]
    });
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.popup}>
        <div className={styles.header}>
          <div className={styles.headerContent}>
            <h2>Code Export</h2>
            <p>Manage how you download your website's code.</p>
          </div>
          <button className={styles.closeButton} onClick={onClose}>
          <Image
                        src="/x.svg"
                        alt="close"
                        width={20}
                        height={20}
                    />
          </button>
        </div>
        <div className={styles.contentWrapper}>
          <div className={styles.tabs}>
            <button 
              className={`${styles.tabButton} ${activeTab === 'html' ? styles.activeTab : ''}`}
              onClick={() => setActiveTab('html')}
            >
              HTML & CSS
            </button>
            <button 
              className={`${styles.tabButton} ${activeTab === 'nextjs' ? styles.activeTab : ''}`}
              onClick={() => setActiveTab('nextjs')}
            >
              Next JS
            </button>
          </div>
          
          {activeTab === 'html' ? (
            <div className={styles.content}>
              <div className={styles.exportTypeContainer}>
                <div className={styles.icon}>
                <Image
                        src="/HTML.svg"
                        alt="Next.js Logo"
                        width={20}
                        height={20}
                    />
                </div>
                <div className={styles.exportTypeText}>Export as HTML & CSS</div>
                <div className={styles.exportFormat}>Zipped</div>
              </div>
              
              <div className={styles.optionsContainer}>
                <div className={styles.checkboxOption}>
                  <label className={styles.checkboxLabel}>
                    <div className={styles.checkbox}>
                      <input 
                        type="checkbox" 
                        checked={options.includeAssets} 
                        onChange={() => handleOptionChange('includeAssets')}
                      />
                      <span className={styles.checkmark}></span>
                    </div>
                    <span>Include assets (images, styles, fonts, etc.)</span>
                  </label>
                </div>
                
                <div className={styles.checkboxOption}>
                  <label className={styles.checkboxLabel}>
                    <div className={styles.checkbox}>
                      <input 
                        type="checkbox" 
                        checked={options.includeCustomCode} 
                        onChange={() => handleOptionChange('includeCustomCode')}
                      />
                      <span className={styles.checkmark}></span>
                    </div>
                    <span>Include custom code</span>
                  </label>
                </div>
              </div>
            </div>
          ) : (
            <div className={styles.content}>
              <div className={styles.exportTypeContainer}>
                <div className={styles.icon}>
                <Image
                        src="/BRAND.svg"
                        alt="Next.js Logo"
                        width={20}
                        height={20}
                    />
                </div>
                <div className={styles.exportTypeText}>Export as Next JS Project</div>
                <div className={styles.exportFormat}>Zipped</div>
              </div>
              
              <div className={styles.optionsContainer}>
                <div className={styles.checkboxOption}>
                  <label className={styles.checkboxLabel}>
                    <div className={styles.checkbox}>
                      <input 
                        type="checkbox" 
                        checked={options.useAppDirectory} 
                        onChange={() => handleOptionChange('useAppDirectory')}
                      />
                      <span className={styles.checkmark}></span>
                    </div>
                    <span>Use 'app' directory (NextJS v13+)</span>
                  </label>
                </div>
                
                <div className={styles.checkboxOption}>
                  <label className={styles.checkboxLabel}>
                    <div className={styles.checkbox}>
                      <input 
                        type="checkbox" 
                        checked={options.includeAssets} 
                        onChange={() => handleOptionChange('includeAssets')}
                      />
                      <span className={styles.checkmark}></span>
                    </div>
                    <span>Include assets locally (images, styles, fonts, etc.)</span>
                  </label>
                </div>

                <div className={styles.checkboxOption}>
                  <label className={styles.checkboxLabel}>
                    <div className={styles.checkbox}>
                      <input 
                        type="checkbox" 
                        checked={options.includeCustomCode} 
                        onChange={() => handleOptionChange('includeCustomCode')}
                      />
                      <span className={styles.checkmark}></span>
                    </div>
                    <span>Include custom code</span>
                  </label>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className={styles.buttonContainer}>
          <button className={styles.downloadButton}>
            {activeTab === 'html' ? 'Download HTML CSS Project' : 'Download Next JS Project'}
          </button>
        </div>
      </div>
    </div>
  );
}