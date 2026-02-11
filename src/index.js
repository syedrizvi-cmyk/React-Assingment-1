import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import FunctionalComponent from "./FunctionalComponent";
import ClassComponent from "./ClassComponent";

ReactDOM.createRoot(document.getElementById('root')).render(
  <>
    <App />
    <FunctionalComponent />
    <ClassComponent />
  </>
);
