import { useState } from 'react'
import './App.css'
import {createTheme, ThemeProvider , styled} from '@mui/material/styles';
import { Container, Typography } from '@mui/material'
import CloudIcon from '@mui/icons-material/Cloud';
import Button from '@mui/material/Button';
import axios from 'axios';
import moment from 'moment';
import 'moment/locale/ar';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

moment.locale('ar');

const theme = createTheme({
  typography: {
    fontFamily: 'IBM',
  },
});

function App() {
    // c1fb1551f8bb9a9a1bf12beb16b9056f  api-key


    const { t , i18n} = useTranslation();
    const [locale, setLocale] = useState('ar');
    const[date, setDate] = useState('');
    const [weatherData, setWeatherData] = useState({
      number:null,
      description:'',
      min:null,
      max:null,
      icon:null
    });

    useEffect(() => {
  moment.locale(locale);
  setDate(moment().format('dddd DD-MM-YYYY'));
}, [locale]);

useEffect(() => {
  console.log("Current language:", i18n.language);

console.log(
  "Arabic loaded:",
  i18n.hasResourceBundle('ar', 'translation')
);

console.log("Cairo:", t('Cairo'));
console.log("Clear sky:", t('clear sky'));
  let isMounted = true;

  const fetchWeatherData = async () => {
    try {
      const response = await axios.get(
        'https://api.openweathermap.org/data/2.5/weather?lat=30.0444&lon=31.2357&units=metric&appid=c1fb1551f8bb9a9a1bf12beb16b9056f'
      );
      if (isMounted) {
        setWeatherData({
          number: Math.round(response.data.main.temp),
          description: response.data.weather[0].description,
          min: Math.round(response.data.main.temp_min),
          max: Math.round(response.data.main.temp_max),
          icon: response.data.weather[0].icon,
        });
      }
    } catch (error) {
      if (isMounted) {
        console.error('Error fetching weather data:', error);
      }
    }
  };

  fetchWeatherData();

  return () => {
    isMounted = false;
  };
}, []);

  return (
    <>
        <div className="App">

      <ThemeProvider theme={theme}>
        <Container maxWidth='sm'>
          <div style={{display:'flex',alignItems:'center',justifyContent:'center',height:'100vh'}}>
            {/* card */}
        <div style={{background:"rgb(28 52 91 / 36%)", padding:'20px',borderRadius:'10px',width:'100%',color:'white',
          boxShadow: '0px 11px 1px  rgba(0,0,0,0.05)'
        }}>
          {/* card content */}
          <div>
            {/* city&time */}
            <div style={{textAlign: 'center', display:'flex',alignItems:'end',justifyContent:'start'}} dir={locale==='ar' ? 'rtl' : 'ltr'}>
                <Typography variant='h2' component='h1' sx={{marginRight:'20px', fontWeight:'600'}}>
                    { t('Cairo')}
                </Typography>
                <Typography variant='h5' component='h2' sx={{marginRight:'20px'}}>
                    {date}
                </Typography>
            </div>
            <hr/>

            <div style={{display:'flex',justifyContent:'space-around'}} dir={locale==='ar' ? 'rtl' : 'ltr'}>
            {/* weather info */}
            <div>
              {/* templeture */}
              <div style={{display:'flex',alignItems:'center',justifyContent:'center'}}>
                <Typography variant="h1" sx={{ textAlign:locale==='ar' ? 'right' : 'left' }}>
                {weatherData.number !== null ? `${weatherData.number}°C` : t('lo')}
                  </Typography>
                {/* todo:image */}
                {/* {weatherData ? <img src={`https://openweathermap.org/img/wn/${weatherData.icon}@2x.png`} alt={weatherData.description} /> : 'Loading'} */}
              </div>
              <Typography variant='h6'>
                {weatherData ? t(weatherData.description) : t('loading')}
              </Typography>
              {/* min & max */}
              <div style={{display:'flex' ,justifyContent:'space-between',alignItems:'center'}}>
                <h5>{t('min')}: {weatherData ? weatherData.min : t('loading')}</h5>
                <h5 style={{margin:'0px 5px'}}>|</h5>
                <h5>{t('max')}: {weatherData ? weatherData.max : t('loading')}</h5>
              </div>
            </div>

            <CloudIcon sx={{fontSize:"200px",color:"white"}}/>
            </div>
          </div>
          <div dir={locale==='ar' ? 'rtl' : 'ltr'} style={{display:'flex',justifyContent:'end',marginTop:'20px'}}>
            <Button  variant='text' sx={{color:'white',textAlign:locale==='ar' ? 'right' : 'left'}} onClick={() => {
            if (locale === 'ar') {
              setLocale('en');
              i18n.changeLanguage('en');
              moment.locale('en');
              
            } else {
              setLocale('ar');
              i18n.changeLanguage('ar');
              moment.locale('ar');
            }
            // setDate(moment().format('dddd DD-MM-YYYY'));
          }}>
            {locale === 'ar' ? 'انجليزي' : 'Arabic'}
          </Button>
          </div>
          

        </div>
          </div>
        </Container>
      </ThemeProvider>
      </div>
    </>
  )
}

export default App
