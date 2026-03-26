import React, { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useTranslation } from 'react-i18next';
import { ThemeProvider } from './context/ThemeContext';
import Header from './components/Header';
import Footer from './components/Footer';
import OperatingSystemCard from './components/OperatingSystemCard';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/main.scss';

function AppContent() {
  const { t, i18n } = useTranslation();
  const [currentLanguage, setCurrentLanguage] = useState(i18n.language);

  useEffect(() => {
    setCurrentLanguage(i18n.language);
  }, [i18n.language]);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('preferred-language', lng);
  };

  useEffect(() => {
    const savedLanguage = localStorage.getItem('preferred-language');
    if (savedLanguage && savedLanguage !== i18n.language) {
      i18n.changeLanguage(savedLanguage);
    }
  }, [i18n]);

  const operatingSystems = [
    {
      id: 'windows',
      title: t('windows'),
      description: t('windows_desc'),
      longDescription: t('windows_long'),
      history: t('windows_history'),
      imagePath: '/images/windows-logo.png',
      features: ['Gaming', 'Office Suite', 'Enterprise', 'Cloud Integration', 'DirectX 12', 'Copilot AI'],
      version: 'Windows 11',
      color: '#0078D4'
    },
    {
      id: 'macos',
      title: t('macos'),
      description: t('macos_desc'),
      longDescription: t('macos_long'),
      history: t('macos_history'),
      imagePath: '/images/macos-logo.png',
      features: ['Design', 'Development', 'Creativity', 'Security', 'iCloud', 'Continuity'],
      version: 'macOS Sonoma',
      color: '#000000'
    },
    {
      id: 'linux',
      title: t('linux'),
      description: t('linux_desc'),
      longDescription: t('linux_long'),
      history: t('linux_history'),
      imagePath: '/images/linux-logo.png',
      features: ['Open Source', 'Server', 'Customization', 'Security', 'Package Managers', 'Terminal'],
      version: 'Ubuntu 24.04 LTS',
      color: '#FCC624'
    },
    {
      id: 'android',
      title: t('android'),
      description: t('android_desc'),
      longDescription: t('android_long'),
      history: t('android_history'),
      imagePath: '/images/android-logo.png',
      features: ['Mobile', 'Customization', 'Google Services', 'Touch UI', 'Google Play', 'Material Design'],
      version: 'Android 14',
      color: '#3DDC84'
    }
  ];

  return (
    <div className="app d-flex flex-column min-vh-100">
      <Header 
        onLanguageChange={changeLanguage}
        currentLanguage={currentLanguage}
      />
      
      <main className="flex-grow-1">
        <Container className="py-4">
          <div className="text-center mb-5 animate__animated animate__fadeIn">
            <h1 className="display-4 fw-bold text-white mb-3">
              {t('title')}
            </h1>
            <p className="lead text-white-50">
              {t('subtitle')}
            </p>
          </div>

          <Row className="g-4">
            {operatingSystems.map((os) => (
              <Col 
                key={os.id} 
                xs={12} 
                sm={6} 
                lg={3}
                className="d-flex animate__animated animate__fadeInUp"
                style={{ animationDelay: `${operatingSystems.indexOf(os) * 0.1}s` }}
              >
                <OperatingSystemCard
                  id={os.id}
                  title={os.title}
                  description={os.description}
                  longDescription={os.longDescription}
                  history={os.history}
                  imagePath={os.imagePath}
                  features={os.features}
                  version={os.version}
                  color={os.color}
                />
              </Col>
            ))}
          </Row>

          <Row className="mt-5">
            <Col xs={12}>
              <div className="stats-section bg-dark bg-opacity-25 p-4 rounded-3 text-white">
                <Row className="g-4 text-center">
                  <Col xs={6} md={3}>
                    <h3 className="h2">4+</h3>
                    <p className="small opacity-75">{t('operating_systems')}</p>
                  </Col>
                  <Col xs={6} md={3}>
                    <h3 className="h2">1985</h3>
                    <p className="small opacity-75">{t('first_release')}</p>
                  </Col>
                  <Col xs={6} md={3}>
                    <h3 className="h2">100%</h3>
                    <p className="small opacity-75">{t('devices')}</p>
                  </Col>
                  <Col xs={6} md={3}>
                    <h3 className="h2">4</h3>
                    <p className="small opacity-75">{t('languages')}</p>
                  </Col>
                </Row>
              </div>
            </Col>
          </Row>

          <Row className="mt-5">
            <Col xs={12}>
              <div className="features-section bg-dark bg-opacity-25 p-4 rounded-3 text-white">
                <h3 className="h4 text-center mb-4">
                  ✨ {t('key_features') || 'Key Features'}
                </h3>
                <Row className="g-3">
                  {operatingSystems.map((os) => (
                    <Col key={os.id} xs={6} md={3}>
                      <div className="feature-item text-center p-2">
                        <div 
                          className="feature-dot mx-auto mb-2"
                          style={{ 
                            width: '12px', 
                            height: '12px', 
                            backgroundColor: os.color,
                            borderRadius: '50%',
                            boxShadow: `0 0 10px ${os.color}`
                          }}
                        />
                        <h4 className="h6 mb-2 fw-bold" style={{ color: os.color }}>
                          {os.title}
                        </h4>
                        <ul className="list-unstyled small opacity-75">
                          {os.features.slice(0, 3).map((feature, idx) => (
                            <li key={idx} className="mb-1">✓ {feature}</li>
                          ))}
                        </ul>
                      </div>
                    </Col>
                  ))}
                </Row>
              </div>
            </Col>
          </Row>
        </Container>
      </main>

      <Footer />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;