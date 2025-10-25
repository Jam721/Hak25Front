import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home/Home';
import CometDetail from './pages/CometDetail/CometDetail';
import './App.css';

function App() {
    return (
        <Router>
            <div className="App">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/comet/:id" element={<CometDetail />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;