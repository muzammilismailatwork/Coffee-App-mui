import '@fontsource/roboto';
import './App.css'
import Navbar from './components/Navbar/Navbar.jsx';
import theme from './assets/theme.js';
import { ThemeProvider } from '@mui/material';
import Coffee from './components/Coffee/Coffee.jsx';
import Hero from './components/Hero/Hero.jsx';



function App() {
 

  return (
    <>
      <ThemeProvider theme={theme}>
        <Navbar/>
        <Hero/>
        <Coffee/>
      </ThemeProvider>
    </>
  )
}

export default App
