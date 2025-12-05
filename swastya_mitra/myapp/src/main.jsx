import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import A from './pages/ArogyaSathi.jsx'
import B from './pages/MedicalRemainder.jsx'
import C from './pages/SwasthyaMitra.jsx'
import D from '../Components/health/DataBackup.jsx'
import E from '../Components/health/HealthUtils.jsx'
import F from '../Components/health/HospitalDatabase.jsx'
import G from '../Components/health/ImageAnalyser.jsx'
import H from '../Components/health/SymptomAnalyser.jsx'
import I from '../Components/health/SymptomDatabase.jsx'
import J from '../Components/health/ThemeProvider.jsx'
import K from '../Components/health/VoiceService.jsx'



// import A from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    < A/>
     < B/>
      < C/>
       < D/>
        < E/>
         < F/>
          < G/>
           < H/>
            < I/>
             < J/>
              < K/>
  </StrictMode>,
)
