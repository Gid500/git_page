import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContextProvider';
import './index.scss'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
    <ThemeProvider>
        <HashRouter>
            <App />
        </HashRouter>
    </ThemeProvider>
)
