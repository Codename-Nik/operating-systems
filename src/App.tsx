import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';
import OperatingSystemCard from './components/OperatingSystemCard';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/main.scss';

function App() {
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'ru', name: 'Русский' },
    { code: 'zh', name: '中文' },
    { code: 'ko', name: '한국어' }
  ];

  const operatingSystems = [
    {
      title: t('windows'),
      description: t('windows_desc'),
      imagePath: '/images/windows-logo.png'
    },
    {
      title: t('macos'),
      description: t('macos_desc'),
      imagePath: '/images/macos-logo.png'
    },
    {
      title: t('linux'),
      description: t('linux_desc'),
      imagePath: '/images/linux-logo.png'
    },
    {
      title: t('android'),
      description: t('android_desc'),
      imagePath: '/images/android-logo.png'
    }
  ];

  return (
    <div className="app">
      <Container fluid className="container-custom">
        <div className="language-selector">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => changeLanguage(lang.code)}
              className={i18n.language === lang.code ? 'active' : ''}
            >
              {lang.name}
            </button>
          ))}
        </div>

        <div className="header">
          <h1>
            <img 
              src="/icons/home-icon.svg" 
              alt="home" 
              style={{ width: '40px', marginRight: '10px' }}
            />
            {t('title')}
          </h1>
          <p>{t('subtitle')}</p>
        </div>

        <Row>
          {operatingSystems.map((os, index) => (
            <Col key={index} xs={12} sm={6} md={4} lg={3} className="mb-4">
              <OperatingSystemCard
                title={os.title}
                description={os.description}
                imagePath={os.imagePath}
              />
            </Col>
          ))}
        </Row>
      </Container>

      <footer className="footer">
        <Container>
          <p>{t('footer_text')}</p>
          <img 
            src="/icons/info-icon.svg" 
            alt="info" 
            style={{ width: '20px', margin: '0 10px' }}
          />
        </Container>
      </footer>
    </div>
  );
}

export default App;