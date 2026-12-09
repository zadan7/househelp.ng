import './index.css';
import App from './Form';
import Header from "./Header";
import reactDom from "./rootRenderer";
// import registerServiceWorker from './registerServiceWorker';


reactDom.render(
  <div>
    <Header />
    <App />
  </div>,
  document.querySelector("#root")
)
