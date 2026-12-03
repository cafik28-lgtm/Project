import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import './App.css';
import Home from './components/Home.jsx';
import Tests from './components/Tests.jsx';
import QuizCard from './components/QuizTypeCard.jsx';

function App() {

  return (
    <>
        <Navbar />
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tests" element={<Tests />} />
            <Route path="/tests/:testId" element={<QuizCard />} />
        </Routes>
    </>
  );
}

export default App;
