import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { RutaProtegida } from './components/acceso/RutaProtegida';
import { Home } from './pages/Home';
import { Module1 } from './pages/Module1';
import { Module2 } from './pages/Module2';
import { Module3 } from './pages/Module3';
import { Module3Practica } from './pages/Module3Practica';
import { Module4 } from './pages/Module4';
import { Module4Practica } from './pages/Module4Practica';
import { Module5 } from './pages/Module5';
import { Module5Practica } from './pages/Module5Practica';
import { Module6 } from './pages/Module6';
import { Module6Practica } from './pages/Module6Practica';
import { Module7 } from './pages/Module7';
import { Module7Practica } from './pages/Module7Practica';
import { Module8 } from './pages/Module8';
import { Module8Practica } from './pages/Module8Practica';
import { Module9 } from './pages/Module9';
import { Module9Practica } from './pages/Module9Practica';
import { Module10 } from './pages/Module10';
import { Module10Practica } from './pages/Module10Practica';
import { Module11 } from './pages/Module11';
import { Module11Practica } from './pages/Module11Practica';
import { Module12 } from './pages/Module12';
import { Module12Practica } from './pages/Module12Practica';
import { Module13 } from './pages/Module13';
import { Module13Practica } from './pages/Module13Practica';
import { Module14 } from './pages/Module14';
import { Module14Practica } from './pages/Module14Practica';
import { Module15 } from './pages/Module15';
import { Module15Practica } from './pages/Module15Practica';
import { Module16 } from './pages/Module16';
import { Module16Practica } from './pages/Module16Practica';
import { Module17 } from './pages/Module17';
import { Module17Practica } from './pages/Module17Practica';
import { Module18 } from './pages/Module18';
import { Module18Practica } from './pages/Module18Practica';
import { Module19 } from './pages/Module19';
import { Module19Practica } from './pages/Module19Practica';
import { Module20 } from './pages/Module20';
import { Module20Practica } from './pages/Module20Practica';
import { Module1Practica } from './pages/Module1Practica';
import { Module2Practica } from './pages/Module2Practica';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route element={<RutaProtegida />}>
            <Route path="module1" element={<Module1 />} />
            <Route path="module1/practica" element={<Module1Practica />} />
            <Route path="module2" element={<Module2 />} />
            <Route path="module2/practica" element={<Module2Practica />} />
            <Route path="module3" element={<Module3 />} />
            <Route path="module3/practica" element={<Module3Practica />} />
            <Route path="module4" element={<Module4 />} />
            <Route path="module4/practica" element={<Module4Practica />} />
            <Route path="module5" element={<Module5 />} />
            <Route path="module5/practica" element={<Module5Practica />} />
            <Route path="module6" element={<Module6 />} />
            <Route path="module6/practica" element={<Module6Practica />} />
            <Route path="module7" element={<Module7 />} />
            <Route path="module7/practica" element={<Module7Practica />} />
            <Route path="module8" element={<Module8 />} />
            <Route path="module8/practica" element={<Module8Practica />} />
            <Route path="module9" element={<Module9 />} />
            <Route path="module9/practica" element={<Module9Practica />} />
            <Route path="module10" element={<Module10 />} />
            <Route path="module10/practica" element={<Module10Practica />} />
            <Route path="module11" element={<Module11 />} />
            <Route path="module11/practica" element={<Module11Practica />} />
            <Route path="module12" element={<Module12 />} />
            <Route path="module12/practica" element={<Module12Practica />} />
            <Route path="module13" element={<Module13 />} />
            <Route path="module13/practica" element={<Module13Practica />} />
            <Route path="module14" element={<Module14 />} />
            <Route path="module14/practica" element={<Module14Practica />} />
            <Route path="module15" element={<Module15 />} />
            <Route path="module15/practica" element={<Module15Practica />} />
            <Route path="module16" element={<Module16 />} />
            <Route path="module16/practica" element={<Module16Practica />} />
            <Route path="module17" element={<Module17 />} />
            <Route path="module17/practica" element={<Module17Practica />} />
            <Route path="module18" element={<Module18 />} />
            <Route path="module18/practica" element={<Module18Practica />} />
            <Route path="module19" element={<Module19 />} />
            <Route path="module19/practica" element={<Module19Practica />} />
            <Route path="module20" element={<Module20 />} />
            <Route path="module20/practica" element={<Module20Practica />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
