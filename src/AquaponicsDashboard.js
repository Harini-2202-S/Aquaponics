import React, { useState, useEffect, useRef } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Droplet, Thermometer, Activity, TrendingUp, Globe, AlertCircle, Wifi, WifiOff, Camera, Upload } from 'lucide-react';

// ============================================
// CONFIGURATION
// ============================================
const CONFIG = {
  MODE: 'TEMPLATE', // 'TEMPLATE' or 'CLOUD'
  API_BASE_URL: 'http://localhost:5000',
  UPDATE_INTERVAL: 3000,
  USE_MOCK_DATA: true // Set false when connecting to real hardware
};

const LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
  { code: 'ta', name: 'தமிழ்', flag: '🇮🇳' },
  { code: 'te', name: 'తెలుగు', flag: '🇮🇳' },
  { code: 'bn', name: 'বাংলা', flag: '🇮🇳' },
  { code: 'mr', name: 'मराठी', flag: '🇮🇳' }
];

// ============================================
// STATIC TRANSLATIONS (fast, no API)
// ============================================
const STATIC_TRANSLATIONS = {
  en: {
    title: 'Advanced Aquaponics IoT Monitoring System',
    subtitle: 'Real-time water quality analysis with ML-based predictive analytics',
    lastUpdate: 'Last Update',
    connectionStatus: 'Connection Status',
    connected: 'Connected',
    disconnected: 'Disconnected',
    mode: 'Mode',
    waterPurityMonitor: 'Water Purity Monitor',
    safetyThreshold: 'Safety Threshold',
    waterSafety: 'Water Safety',
    anomaly: 'Anomaly',
    nitrate: 'Nitrate',
    safe: 'SAFE',
    risk: 'RISK',
    detected: 'DETECTED',
    normal: 'NORMAL',
    confidence: 'confidence',
    waterTemp: 'Water Temperature',
    phLevel: 'pH Level',
    turbidity: 'Turbidity',
    ammonia: 'Ammonia',
    conductance: 'Conductance',
    tds: 'TDS',
    trendAnalysis: 'Contamination Risk Trend Analysis',
    ecoliPrediction: 'E. coli Prediction',
    temperature: 'Temperature',
    plantDisease: 'Plant Disease Detection',
    uploadImage: 'Upload Plant Image',
    analyzing: 'Analyzing...',
    diseaseDetected: 'Disease Detected',
    healthy: 'Healthy Plant',
    goodStatus: 'Normal',
    warningStatus: 'Alert',
    monitoringStatus: 'Monitoring',
    'Air Quality Index': 'Air Quality Index',
    'CO2 Level': 'CO2 Level',
    'Atmospheric Ammonia': 'Atmospheric Ammonia',
    'Atmospheric Nitrogen': 'Atmospheric Nitrogen',
    'Plant Water Level': 'Plant Water Level',
    'Air Temperature': 'Air Temperature',
    'Relative Humidity': 'Relative Humidity',
    'AQI Score': 'AQI Score'
  },

  hi: {
    title: 'एडवांस्ड एक्वापोनिक्स IoT मॉनिटरिंग सिस्टम',
    subtitle: 'एमएल‑आधारित प्रेडिक्टिव एनालिटिक्स के साथ रियल‑टाइम जल गुणवत्ता विश्लेषण',
    lastUpdate: 'अंतिम अपडेट',
    connectionStatus: 'कनेक्शन स्थिति',
    connected: 'कनेक्टेड',
    disconnected: 'डिसकनेक्टेड',
    mode: 'मोड',
    waterPurityMonitor: 'जल शुद्धता मॉनिटर',
    safetyThreshold: 'सुरक्षा सीमा',
    waterSafety: 'जल सुरक्षा',
    anomaly: 'असामान्यता',
    nitrate: 'नाइट्रेट',
    safe: 'सुरक्षित',
    risk: 'जोखिम',
    detected: 'पता चला',
    normal: 'सामान्य',
    confidence: 'विश्वास स्तर',
    waterTemp: 'पानी का तापमान',
    phLevel: 'pH स्तर',
    turbidity: 'गंदलापन',
    ammonia: 'अमोनिया',
    conductance: 'चालकता',
    tds: 'TDS',
    trendAnalysis: 'प्रदूषण जोखिम ट्रेंड विश्लेषण',
    ecoliPrediction: 'E. coli पूर्वानुमान',
    temperature: 'तापमान',
    plantDisease: 'पौधों की बीमारी पहचान',
    uploadImage: 'पौधे की छवि अपलोड करें',
    analyzing: 'विश्लेषण हो रहा है...',
    diseaseDetected: 'बीमारी पाई गई',
    healthy: 'स्वस्थ पौधा',
    goodStatus: 'सामान्य',
    warningStatus: 'चेतावनी',
    monitoringStatus: 'निगरानी',
    'Air Quality Index': 'वायु गुणवत्ता सूचकांक',
    'CO2 Level': 'CO₂ स्तर',
    'Atmospheric Ammonia': 'वायुमंडलीय अमोनिया',
    'Atmospheric Nitrogen': 'वायुमंडलीय नाइट्रोजन',
    'Plant Water Level': 'पौधे का जल स्तर',
    'Air Temperature': 'वायु तापमान',
    'Relative Humidity': 'आपेक्षिक आर्द्रता',
    'AQI Score': 'AQI स्कोर'
  },

  ta: {
    title: 'மேம்பட்ட அக்வாபொனிக்ஸ் IoT கண்காணிப்பு அமைப்பு',
    subtitle: 'எம்.எல். அடிப்படையிலான முன்னறிவிப்புகளுடன் நேரடி நீர் தர பகுப்பாய்வு',
    lastUpdate: 'கடைசி புதுப்பிப்பு',
    connectionStatus: 'இணைப்பு நிலை',
    connected: 'இணைக்கப்பட்டது',
    disconnected: 'இணைக்கப்படவில்லை',
    mode: 'முறை',
    waterPurityMonitor: 'நீர் தூய்மை கண்காணிப்பு',
    safetyThreshold: 'பாதுகாப்பு வரம்பு',
    waterSafety: 'நீர் பாதுகாப்பு',
    anomaly: 'சீர்கேடு',
    nitrate: 'நைட்ரேட்',
    safe: 'பாதுகாப்பு',
    risk: 'அபாயம்',
    detected: 'கண்டறியப்பட்டது',
    normal: 'சாதாரணம்',
    confidence: 'நம்பிக்கை',
    waterTemp: 'நீர் வெப்பநிலை',
    phLevel: 'pH நிலை',
    turbidity: 'கொந்தளிப்பு',
    ammonia: 'அமோனியா',
    conductance: 'கடத்துத்திறன்',
    tds: 'TDS',
    trendAnalysis: 'கலங்கல் அபாய போக்கு பகுப்பாய்வு',
    ecoliPrediction: 'E. coli கணிப்பு',
    temperature: 'வெப்பநிலை',
    plantDisease: 'தாவர நோய் கண்டறிதல்',
    uploadImage: 'தாவரப் படத்தை பதிவேற்று',
    analyzing: 'பகுப்பாய்வு நடைபெறுகிறது...',
    diseaseDetected: 'நோய் கண்டறியப்பட்டது',
    healthy: 'ஆரோக்கியமான தாவரம்',
    goodStatus: 'சாதாரணம்',
    warningStatus: 'எச்சரிக்கை',
    monitoringStatus: 'கண்காணிப்பு',
    'Air Quality Index': 'காற்று தரக் குறியீடு',
    'CO2 Level': 'CO₂ நிலை',
    'Atmospheric Ammonia': 'வாயு அமோனியா',
    'Atmospheric Nitrogen': 'வாயு நைட்ரஜன்',
    'Plant Water Level': 'தாவர நீர் நிலை',
    'Air Temperature': 'காற்று வெப்பநிலை',
    'Relative Humidity': 'இணை ஈரப்பதம்',
    'AQI Score': 'AQI மதிப்பு'
  },

  te: {
    title: 'అధునాతన ఆక్వాపొనిక్స్ IoT మానిటరింగ్ వ్యవస్థ',
    subtitle: 'ML ఆధారిత ముందస్తు విశ్లేషణలతో రియల్‑టైమ్ నీటి నాణ్యత విశ్లేషణ',
    lastUpdate: 'చివరి నవీకరణ',
    connectionStatus: 'కనెక్షన్ స్థితి',
    connected: 'కనెక్ట్ అయింది',
    disconnected: 'డిస్కనెక్ట్ అయింది',
    mode: 'మోడ్',
    waterPurityMonitor: 'నీటి పరిశుభ్రత మానిటర్',
    safetyThreshold: 'భద్రత పరిమితి',
    waterSafety: 'నీటి భద్రత',
    anomaly: 'అసాధారణం',
    nitrate: 'నైట్రేట్',
    safe: 'సురక్షితం',
    risk: 'ప్రమాదం',
    detected: 'గుర్తించబడింది',
    normal: 'సాధారణం',
    confidence: 'నమ్మక స్థాయి',
    waterTemp: 'నీటి ఉష్ణోగ్రత',
    phLevel: 'pH స్థాయి',
    turbidity: 'మబ్బుదనం',
    ammonia: 'అమోనియా',
    conductance: 'కండక్టెన్స్',
    tds: 'TDS',
    trendAnalysis: 'కాలుష్య ప్రమాద ట్రెండ్ విశ్లేషణ',
    ecoliPrediction: 'E. coli అంచనా',
    temperature: 'ఉష్ణోగ్రత',
    plantDisease: 'మొక్కల వ్యాధి గుర్తింపు',
    uploadImage: 'మొక్కల చిత్రాన్ని అప్‌లోడ్ చేయండి',
    analyzing: 'విశ్లేషణ జరుగుతోంది...',
    diseaseDetected: 'వ్యాధి గుర్తించబడింది',
    healthy: 'ఆరోగ్యకరమైన మొక్క',
    goodStatus: 'సాధారణం',
    warningStatus: 'హెచ్చరిక',
    monitoringStatus: 'మానిటరింగ్',
    'Air Quality Index': 'గాలి నాణ్యత సూచిక',
    'CO2 Level': 'CO₂ స్థాయి',
    'Atmospheric Ammonia': 'వాతావరణ అమోనియా',
    'Atmospheric Nitrogen': 'వాతావరణ నైట్రజన్',
    'Plant Water Level': 'మొక్కల నీటి స్థాయి',
    'Air Temperature': 'గాలి ఉష్ణోగ్రత',
    'Relative Humidity': 'సాపేక్ష ఆర్ద్రత',
    'AQI Score': 'AQI స్కోరు'
  },

  bn: {
    title: 'উন্নত অ্যাকুয়াপনিক্স IoT মনিটরিং সিস্টেম',
    subtitle: 'এমএল‑ভিত্তিক প্রেডিক্টিভ অ্যানালিটিক্স সহ রিয়েল‑টাইম জলমান বিশ্লেষণ',
    lastUpdate: 'সর্বশেষ আপডেট',
    connectionStatus: 'সংযোগের অবস্থা',
    connected: 'সংযুক্ত',
    disconnected: 'সংযোগ বিচ্ছিন্ন',
    mode: 'মোড',
    waterPurityMonitor: 'জল বিশুদ্ধতা মনিটর',
    safetyThreshold: 'নিরাপত্তা সীমা',
    waterSafety: 'জল নিরাপত্তা',
    anomaly: 'অস্বাভাবিকতা',
    nitrate: 'নাইট্রেট',
    safe: 'নিরাপদ',
    risk: 'ঝুঁকি',
    detected: 'সনাক্ত হয়েছে',
    normal: 'স্বাভাবিক',
    confidence: 'বিশ্বাসযোগ্যতা',
    waterTemp: 'জলের তাপমাত্রা',
    phLevel: 'pH মান',
    turbidity: 'ঘোলা ভাব',
    ammonia: 'অ্যামোনিয়া',
    conductance: 'কন্ডাক্ট্যান্স',
    tds: 'TDS',
    trendAnalysis: 'দূষণ ঝুঁকি প্রবণতা বিশ্লেষণ',
    ecoliPrediction: 'E. coli পূর্বাভাস',
    temperature: 'তাপমাত্রা',
    plantDisease: 'গাছের রোগ শনাক্তকরণ',
    uploadImage: 'গাছের ছবি আপলোড করুন',
    analyzing: 'বিশ্লেষণ করা হচ্ছে...',
    diseaseDetected: 'রোগ সনাক্ত হয়েছে',
    healthy: 'সুস্থ গাছ',
    goodStatus: 'স্বাভাবিক',
    warningStatus: 'সতর্কতা',
    monitoringStatus: 'মনিটরিং',
    'Air Quality Index': 'বায়ুর মান সূচক',
    'CO2 Level': 'CO₂ মাত্রা',
    'Atmospheric Ammonia': 'বায়ুমণ্ডলীয় অ্যামোনিয়া',
    'Atmospheric Nitrogen': 'বায়ুমণ্ডলীয় নাইট্রোজেন',
    'Plant Water Level': 'গাছের জলের স্তর',
    'Air Temperature': 'বায়ুর তাপমাত্রা',
    'Relative Humidity': 'আপেক্ষিক আর্দ্রতা',
    'AQI Score': 'AQI স্কোর'
  },

  mr: {
    title: 'अॅडव्हान्स्ड अॅक्वापोनिक्स IoT मॉनिटरिंग सिस्टम',
    subtitle: 'एमएल‑आधारित प्रेडिक्टिव अॅनालिटिक्ससह रिअल‑टाइम पाणी गुणवत्ता विश्लेषण',
    lastUpdate: 'शेवटचा अद्यतन',
    connectionStatus: 'कनेक्शन स्थिती',
    connected: 'कनेक्टेड',
    disconnected: 'डिसकनेक्टेड',
    mode: 'मोड',
    waterPurityMonitor: 'पाणी शुद्धता मॉनिटर',
    safetyThreshold: 'सुरक्षा मर्यादा',
    waterSafety: 'पाणी सुरक्षितता',
    anomaly: 'अनियमितता',
    nitrate: 'नायट्रेट',
    safe: 'सुरक्षित',
    risk: 'धोका',
    detected: 'आढळले',
    normal: 'सामान्य',
    confidence: 'विश्वासाचा स्तर',
    waterTemp: 'पाण्याचे तापमान',
    phLevel: 'pH स्तर',
    turbidity: 'कर्दमत्व',
    ammonia: 'अॅमोनिया',
    conductance: 'कंडक्टन्स',
    tds: 'TDS',
    trendAnalysis: 'प्रदूषण जोखीम ट्रेंड विश्लेषण',
    ecoliPrediction: 'E. coli अंदाज',
    temperature: 'तापमान',
    plantDisease: 'वनस्पती रोग शोध',
    uploadImage: 'वनस्पतीचा फोटो अपलोड करा',
    analyzing: 'विश्लेषण सुरू आहे...',
    diseaseDetected: 'रोग आढळला',
    healthy: 'निरोगी वनस्पती',
    goodStatus: 'सामान्य',
    warningStatus: 'इशारा',
    monitoringStatus: 'मॉनिटरिंग',
    'Air Quality Index': 'हवेची गुणवत्ता निर्देशांक',
    'CO2 Level': 'CO₂ पातळी',
    'Atmospheric Ammonia': 'वायुमंडलीय अॅमोनिया',
    'Atmospheric Nitrogen': 'वायुमंडलीय नायट्रोजन',
    'Plant Water Level': 'वनस्पतीतील पाण्याची पातळी',
    'Air Temperature': 'हवेचे तापमान',
    'Relative Humidity': 'सापेक्ष आर्द्रता',
    'AQI Score': 'AQI गुण'
  }
};

const AquaponicsDashboard = () => {
  const [language, setLanguage] = useState('en');
  const [translations, setTranslations] = useState({});
  const [isConnected, setIsConnected] = useState(false);
  const [connectionError, setConnectionError] = useState('');
  
  const [sensorData, setSensorData] = useState({
    dissolvedOxygen: 7.2,
    nitrate: 500,
    specificConductance: 285,
    waterTemp: 25.0,
    totalSuspendedSolids: 12.3,
    turbidity: 45.0,
    pH: 7.5,
    ammonia: 0.5
  });

  const [prediction, setPrediction] = useState({
    ecoliLevel: 150,
    safetyStatus: 'SAFE',
    confidence: 87,
    waterSafe: true,
    airQualityGood: true,
    nitrateLevel: 500,
    isAnomaly: false,
    growthScore: 0.75,
    alerts: []
  });

  //AQI state 
  const [aqiData, setAqiData] = useState({
    CO2_ppm: 600,
    atmospheric_ammonia: 15,
    atmospheric_nitrogen: 78,
    plant_water_level: 70,
    air_temperature: 25,
    relative_humidity: 60,
    aqi_quality: 'Good',
    aqi_score: 75
  });

  const [historicalData, setHistoricalData] = useState([]);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const isInitialized = useRef(false);
  const translationCache = useRef({});

  // ============================================
  // LOAD TRANSLATIONS 
  // ============================================
  useEffect(() => {
    const langPack = STATIC_TRANSLATIONS[language] || STATIC_TRANSLATIONS.en;
    setTranslations(langPack);
  }, [language]);

  // ============================================
  // FETCH SENSOR DATA
  // ============================================
  const fetchSensorData = async () => {
    try {
      const response = await fetch(`${CONFIG.API_BASE_URL}/api/sensors/current`);
      if (!response.ok) throw new Error('Sensor API failed');
      
      const data = await response.json();
      setSensorData(prev => ({
        ...prev,
        dissolvedOxygen: data.dissolvedOxygen || data.DO,
        nitrate: data.nitrate,
        specificConductance: data.specificConductance,
        waterTemp: data.waterTemp || data.temperature,
        totalSuspendedSolids: data.totalSuspendedSolids,
        turbidity: data.turbidity,
        pH: data.pH,
        ammonia: data.ammonia
      }));
      
      setIsConnected(true);
      setConnectionError('');
      return data;
    } catch (err) {
      console.error('Error fetching sensor data:', err);
      setIsConnected(false);
      setConnectionError(err.message);
      return null;
    }
  };

  // ============================================
  // FETCH ML PREDICTION
  // ============================================
  const fetchPrediction = async (currentSensorData) => {
    try {
      const response = await fetch(`${CONFIG.API_BASE_URL}/api/ml/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(currentSensorData)
      });
      
      if (!response.ok) throw new Error('Prediction API failed');
      
      const data = await response.json();
      setPrediction(prev => ({
        ...prev,
        ...data
      }));
      return data;
    } catch (err) {
      console.error('Error fetching prediction:', err);
      return null;
    }
  };

  // ============================================
  // UPDATE HISTORICAL DATA
  // ============================================
  const updateHistoricalData = (ecoliLevel, dissolvedOxygen, waterTemp) => {
    const currentTime = new Date().toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    });
    
    setHistoricalData(prev => {
      const newData = [...prev, {
        time: currentTime,
        ecoli: ecoliLevel,
        do: dissolvedOxygen,
        temp: waterTemp
      }];
      return newData.slice(-20);
    });
  };

  // ============================================
  // MOCK DATA SIMULATION
  // ============================================
  const simulateMockData = () => {
    setSensorData(prev => ({
      ...prev,
      dissolvedOxygen: +(prev.dissolvedOxygen + (Math.random() - 0.5) * 0.2).toFixed(2),
      waterTemp: +(prev.waterTemp + (Math.random() - 0.5) * 0.3).toFixed(1),
      pH: +(prev.pH + (Math.random() - 0.5) * 0.1).toFixed(2),
      ammonia: +(prev.ammonia + (Math.random() - 0.5) * 0.1).toFixed(2)
    }));

    const newEcoli = Math.floor(150 + (Math.random() - 0.5) * 30);
    setPrediction(prev => ({
      ...prev,
      ecoliLevel: newEcoli,
      safetyStatus: newEcoli < 235 ? 'SAFE' : 'WARNING',
      confidence: Math.floor(85 + Math.random() * 10),
      waterSafe: newEcoli < 235,
      airQualityGood: true,
      nitrateLevel: sensorData.nitrate,
      isAnomaly: Math.random() < 0.1,
      growthScore: 0.7 + Math.random() * 0.2,
      alerts: []
    }));

    setAqiData(prev => {
      const nextScore = +(prev.aqi_score + (Math.random() - 0.5) * 2).toFixed(1); 
      const clampedScore = Math.min(90, Math.max(70, nextScore));                

      const quality =
        clampedScore >= 80 ? 'Good' :
        clampedScore >= 60 ? 'Moderate' :
        'Poor';

      return {
        ...prev,
        CO2_ppm: +(prev.CO2_ppm + (Math.random() - 0.5) * 10).toFixed(1),
        atmospheric_ammonia: +(prev.atmospheric_ammonia + (Math.random() - 0.5)).toFixed(2),
        atmospheric_nitrogen: +(78 + (Math.random() - 0.5) * 0.1).toFixed(2),
        plant_water_level: +(prev.plant_water_level + (Math.random() - 0.5) * 1.5).toFixed(1),
        air_temperature: sensorData.waterTemp,
        relative_humidity: +(prev.relative_humidity + (Math.random() - 0.5) * 2).toFixed(1),
        aqi_quality: quality,
        aqi_score: clampedScore
      };
    });

    updateHistoricalData(newEcoli, sensorData.dissolvedOxygen, sensorData.waterTemp);
    setIsConnected(true);
  };

  // ============================================
  // MAIN UPDATE FUNCTION
  // ============================================
  useEffect(() => {
    const updateData = async () => {
      if (CONFIG.USE_MOCK_DATA) {
        simulateMockData();
      } else {
        const newSensorData = await fetchSensorData();
        if (newSensorData) {
          const predictionData = await fetchPrediction(newSensorData);
          if (predictionData) {
            updateHistoricalData(
              predictionData.ecoliLevel,
              newSensorData.dissolvedOxygen || newSensorData.DO,
              newSensorData.waterTemp || newSensorData.temperature
            );
          }
        }
      }
      setLastUpdate(new Date());
    };

    if (!isInitialized.current) {
      updateData();
      isInitialized.current = true;
    }

    const interval = setInterval(updateData, CONFIG.UPDATE_INTERVAL);
    return () => clearInterval(interval);
  }, []);

  const AQIStatusCard = () => {
    const getAQIColor = (score) => {
      if (score >= 80) return { bg: '#77f5b4ff', border: '#10b981', text: '#065f46' };
      if (score >= 60) return { bg: '#70a8f1ff', border: '#3b82f6', text: '#1e40af' };
      if (score >= 40) return { bg: '#f6db6fff', border: '#f59e0b', text: '#92400e' };
      return { bg: '#fee2e2', border: '#ef4444', text: '#991b1b' };
    };

    const colors = getAQIColor(aqiData.aqi_score);

    return (
      <div style={{
        background: `linear-gradient(135deg, ${colors.border}, ${colors.bg})`,
        borderRadius: '12px',
        padding: '24px',
        marginBottom: '24px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
        color: 'white'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Activity size={32} />
            <div>
              <h2 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>
                {translations['Air Quality Index'] || 'Air Quality Index'}
              </h2>
              <p style={{ margin: 0, fontSize: '14px', opacity: 0.9 }}>
                Atmospheric Environment Monitor
              </p>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '48px', fontWeight: 'bold' }}>{aqiData.aqi_score}</div>
            <div style={{ fontSize: '14px', opacity: 0.9 }}>
              {translations['AQI Score'] || 'AQI Score'}
            </div>
          </div>
        </div>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '12px',
          paddingTop: '16px',
          borderTop: '1px solid rgba(255,255,255,0.3)'
        }}>
          <div>
            <div style={{ fontSize: '12px', opacity: 0.8 }}>Quality Status</div>
            <div style={{ fontWeight: '600', fontSize: '16px' }}>{aqiData.aqi_quality}</div>
          </div>
          <div>
            <div style={{ fontSize: '12px', opacity: 0.8 }}>CO₂ Level</div>
            <div style={{ fontWeight: '600', fontSize: '16px' }}>{aqiData.CO2_ppm} ppm</div>
          </div>
          <div>
            <div style={{ fontSize: '12px', opacity: 0.8 }}>Humidity</div>
            <div style={{ fontWeight: '600', fontSize: '16px' }}>{aqiData.relative_humidity}%</div>
          </div>
        </div>
      </div>
    );
  };

  // ============================================
  // SENSOR CARD COMPONENT
  // ============================================
  const SensorCard = ({ icon: Icon, label, value, unit, status }) => (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '8px',
      padding: '16px',
      borderLeft: `4px solid ${status === 'good' ? '#10b981' : status === 'warning' ? '#f59e0b' : '#3b82f6'}`,
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
      transition: 'all 0.3s ease'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Icon size={20} style={{ color: '#6b7280' }} />
          <span style={{ fontSize: '14px', fontWeight: '500', color: '#6b7280' }}>{label}</span>
        </div>
        <span style={{
          fontSize: '12px',
          padding: '4px 8px',
          borderRadius: '4px',
          backgroundColor: status === 'good' ? '#d1fae5' : status === 'warning' ? '#fef3c7' : '#dbeafe',
          color: status === 'good' ? '#065f46' : status === 'warning' ? '#92400e' : '#1e40af'
        }}>
          {status === 'good' ? translations.goodStatus : status === 'warning' ? translations.warningStatus : translations.monitoringStatus}
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
        <span style={{ fontSize: '24px', fontWeight: 'bold' }}>{value}</span>
        <span style={{ fontSize: '14px', color: '#6b7280' }}>{unit}</span>
      </div>
    </div>
  );

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb', padding: '24px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Language Selector */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '16px', gap: '8px', flexWrap: 'wrap' }}>
          <Globe size={20} style={{ marginTop: '6px', color: '#6b7280' }} />
          {LANGUAGES.map(lang => (
            <button
              key={lang.code}
              onClick={() => setLanguage(lang.code)}
              style={{
                padding: '6px 12px',
                borderRadius: '6px',
                border: language === lang.code ? '2px solid #2563eb' : '1px solid #d1d5db',
                backgroundColor: language === lang.code ? '#eff6ff' : 'white',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: language === lang.code ? '600' : '400',
                transition: 'all 0.2s'
              }}
            >
              {lang.flag} {lang.name}
            </button>
          ))}
        </div>

        {/* Header */}
        <div style={{ marginBottom: '24px' }}>
          <h1 style={{ fontSize: '30px', fontWeight: 'bold', color: '#111827', marginBottom: '8px' }}>
            {translations.title || 'Advanced Aquaponics IoT Monitoring System'}
          </h1>
          <p style={{ color: '#6b7280' }}>
            {translations.subtitle || 'Real-time water quality analysis with ML-based predictive analytics'}
          </p>
          <p style={{ color: '#9ca3af', fontSize: '14px', marginTop: '4px' }}>
            {translations.lastUpdate || 'Last Update'}: {lastUpdate.toLocaleTimeString()}
          </p>
        </div>

        {/* Connection Status */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          padding: '16px',
          marginBottom: '24px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {isConnected ? <Wifi size={24} color="#10b981" /> : <WifiOff size={24} color="#ef4444" />}
            <div>
              <div style={{ fontWeight: '600' }}>{translations.connectionStatus || 'Connection Status'}</div>
              <div style={{ fontSize: '14px', color: '#6b7280' }}>
                {translations.mode || 'Mode'}: {CONFIG.MODE} | {isConnected ? (translations.connected || 'Connected') : (translations.disconnected || 'Disconnected')}
              </div>
            </div>
          </div>
          <div style={{
            padding: '6px 12px',
            borderRadius: '9999px',
            backgroundColor: isConnected ? '#d1fae5' : '#fee2e2',
            color: isConnected ? '#065f46' : '#991b1b',
            fontSize: '14px',
            fontWeight: '600'
          }}>
            {isConnected ? '● ' + (translations.connected || 'CONNECTED') : '● ' + (translations.disconnected || 'DISCONNECTED')}
          </div>
        </div>

        {/* Error Banner */}
        {connectionError && (
          <div style={{
            backgroundColor: '#fee2e2',
            border: '1px solid #fca5a5',
            borderRadius: '8px',
            padding: '12px',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            color: '#991b1b'
          }}>
            <AlertCircle size={20} />
            <span>{connectionError}</span>
          </div>
        )}

        {/* ML Prediction Card */}
        <div style={{
          background: 'linear-gradient(to right, #2563eb, #1d4ed8)',
          borderRadius: '8px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          padding: '24px',
          marginBottom: '24px',
          color: 'white'
        }}>
          <AQIStatusCard />
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Activity size={32} />
              <div>
                <h2 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>{translations.title || 'Aquaponics System'}</h2>
                <p style={{ color: '#bfdbfe', margin: 0 }}>{translations.waterPurityMonitor || 'Water Purity Monitor'}</p>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '40px', fontWeight: 'bold' }}>{prediction.ecoliLevel}</div>
              <div style={{ fontSize: '14px', color: '#bfdbfe' }}>CFU/100ml</div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
            <div style={{
              padding: '8px 16px',
              borderRadius: '9999px',
              backgroundColor: prediction.safetyStatus === 'SAFE' ? '#10b981' : '#f59e0b'
            }}>
              <span style={{ fontWeight: 'bold' }}>{prediction.safetyStatus === 'SAFE' ? translations.safe : 'WARNING'}</span>
              <span style={{ marginLeft: '8px', fontSize: '14px' }}>({prediction.confidence}% {translations.confidence || 'confidence'})</span>
            </div>
            <div style={{ fontSize: '14px', color: '#bfdbfe' }}>
              {translations.safetyThreshold || 'Safety Threshold'}: 235 CFU/100ml
            </div>
          </div>
          
          {/* Additional ML Metrics */}
          <div style={{
            marginTop: '16px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '12px',
            paddingTop: '16px',
            borderTop: '1px solid rgba(255,255,255,0.2)'
          }}>
            <div>
              <span style={{ fontSize: '14px', color: '#bfdbfe' }}>{translations.waterSafety || 'Water Safety'}: </span>
              <span style={{ fontWeight: '600' }}>
                {prediction.waterSafe ? (translations.safe || 'SAFE') : (translations.risk || 'RISK')}
              </span>
            </div>
            <div>
              <span style={{ fontSize: '14px', color: '#bfdbfe' }}>{translations.anomaly || 'Anomaly'}: </span>
              <span style={{ fontWeight: '600' }}>
                {prediction.isAnomaly ? (translations.detected || 'DETECTED') : (translations.normal || 'NORMAL')}
              </span>
            </div>
            <div>
              <span style={{ fontSize: '14px', color: '#bfdbfe' }}>{translations.nitrate || 'Nitrate'}: </span>
              <span style={{ fontWeight: '600' }}>
                {prediction.nitrateLevel.toFixed(0)} g/ml
              </span>
            </div>
          </div>

          {/* Alerts */}
          {prediction.alerts && prediction.alerts.length > 0 && (
            <div style={{
              marginTop: '16px',
              backgroundColor: 'rgba(239, 68, 68, 0.2)',
              border: '1px solid rgba(239, 68, 68, 0.4)',
              borderRadius: '6px',
              padding: '12px'
            }}>
              <div style={{ fontWeight: '600', marginBottom: '8px' }}>⚠️ Alerts</div>
              <ul style={{ margin: 0, paddingLeft: '20px' }}>
                {prediction.alerts.map((alert, idx) => (
                  <li key={idx} style={{ fontSize: '14px' }}>{alert}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Sensor Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '16px',
          marginBottom: '24px'
        }}>
          <SensorCard 
            icon={Thermometer}
            label={translations.waterTemp || 'Water Temperature'}
            value={sensorData.waterTemp}
            unit="°C"
            status={sensorData.waterTemp < 28 ? "good" : "warning"}
          />
          <SensorCard 
            icon={Activity}
            label={translations.phLevel || 'pH Level'}
            value={sensorData.pH}
            unit=""
            status={(sensorData.pH >= 6.5 && sensorData.pH <= 8.5) ? "good" : "warning"}
          />
          <SensorCard 
            icon={TrendingUp}
            label={translations.turbidity || 'Turbidity'}
            value={sensorData.turbidity}
            unit="NTU"
            status={sensorData.turbidity < 100 ? "good" : "warning"}
          />
          <SensorCard 
            icon={Droplet}
            label={translations.nitrate || 'Nitrate'}
            value={sensorData.nitrate}
            unit="g/ml"
            status={sensorData.nitrate < 1500 ? "good" : "warning"}
          />
          <SensorCard 
            icon={Activity}
            label={translations.ammonia || 'Ammonia'}
            value={sensorData.ammonia}
            unit="g/ml"
            status={sensorData.ammonia < 2 ? "good" : "warning"}
          />
          <SensorCard 
            icon={Droplet}
            label={translations.conductance || 'Conductance'}
            value={sensorData.specificConductance}
            unit="µS/cm"
            status="good"
          />
          <SensorCard 
            icon={Activity}
            label={translations.tds || 'TDS'}
            value={sensorData.totalSuspendedSolids}
            unit="mg/L"
            status="good"
          />
          <SensorCard 
            icon={Activity}
            label={translations['CO2 Level'] || 'CO2 Level'}
            value={aqiData.CO2_ppm}
            unit="ppm"
            status={aqiData.CO2_ppm < 1000 ? "good" : "warning"}
          />
          <SensorCard 
            icon={Activity}
            label={translations['Atmospheric Ammonia'] || 'Atm. Ammonia'}
            value={aqiData.atmospheric_ammonia}
            unit="g/ml"
            status={aqiData.atmospheric_ammonia < 30 ? "good" : "warning"}
          />
          <SensorCard 
            icon={Activity}
            label={translations['Atmospheric Nitrogen'] || 'Atm. Nitrogen'}
            value={aqiData.atmospheric_nitrogen}
            unit="%"
            status="good"
          />
          <SensorCard 
            icon={Droplet}
            label={translations['Plant Water Level'] || 'Plant Water'}
            value={aqiData.plant_water_level}
            unit="%"
            status={aqiData.plant_water_level > 50 ? "good" : "warning"}
          />
          <SensorCard 
            icon={Thermometer}
            label={translations['Air Temperature'] || 'Air Temp'}
            value={aqiData.air_temperature}
            unit="°C"
            status={aqiData.air_temperature < 30 ? "good" : "warning"}
          />
          <SensorCard 
            icon={Droplet}
            label={translations['Relative Humidity'] || 'Humidity'}
            value={aqiData.relative_humidity}
            unit="%"
            status={(aqiData.relative_humidity > 40 && aqiData.relative_humidity < 70) ? "good" : "warning"}
          />
        </div>

        {/* Historical Chart */}
        <div style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          padding: '24px'
        }}>
          <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px' }}>
            {translations.trendAnalysis || 'Contamination Risk Trend Analysis'}
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={historicalData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis 
                dataKey="time" 
                tick={{ fontSize: 12 }}
                stroke="#6b7280"
              />
              <YAxis 
                yAxisId="left" 
                label={{ value: 'E. coli (CFU/100ml)', angle: -90, position: 'insideLeft', style: { fontSize: 12 } }}
                tick={{ fontSize: 12 }}
                stroke="#6b7280"
              />
              <YAxis 
                yAxisId="right" 
                orientation="right" 
                label={{ value: translations.temperature || 'Temperature', angle: 90, position: 'insideRight', style: { fontSize: 12 } }}
                tick={{ fontSize: 12 }}
                stroke="#6b7280"
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '6px',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}
              />
              <Legend />
              <Line 
                yAxisId="left" 
                type="monotone" 
                dataKey="ecoli" 
                stroke="#ef4444" 
                strokeWidth={3}
                dot={{ r: 4, fill: '#ef4444' }}
                name={translations.ecoliPrediction || 'E. coli Prediction'}
                animationDuration={500}
              />
              <Line 
                yAxisId="right" 
                type="monotone" 
                dataKey="temp" 
                stroke="#10b981" 
                strokeWidth={3}
                dot={{ r: 4, fill: '#10b981' }}
                name={translations.temperature || 'Temperature'}
                animationDuration={500}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

      </div>
    </div>
  );
};

export default AquaponicsDashboard;
