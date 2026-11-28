import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AlunoProvider } from '@/lib/AlunoContext';
import ScrollToTop from './components/ScrollToTop';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import Curso from '@/pages/Curso';
import Area from '@/pages/Area';
import SecaoDetail from '@/pages/SecaoDetail';
// Add page imports here

function App() {
  return (
    <AlunoProvider>
      <Router>
        <ScrollToTop />
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/curso/:cursoId" element={<Curso />} />
            <Route path="/curso/:cursoId/:areaId" element={<Area />} />
            <Route path="/curso/:cursoId/:areaId/:secaoId" element={<SecaoDetail />} />
          </Route>
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </Router>
    </AlunoProvider>
  )
}

export default App
