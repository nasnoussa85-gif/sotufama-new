import React,{useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import './styles/original.css';
import './styles/reconstructed.css';
import routes from './routes.json';
import slides from './slides.json';
import {setupInteractions} from './interactions.js';

const pages = import.meta.glob('./pages/**/*.html', {query:'?raw', import:'default',eager:true});
const common = import.meta.glob('./components/*.html', {query:'?raw',import:'default',eager:true});
const path = location.pathname.replace(/\/index\.html$/, '/').replace(/\/?$/, '/');
const route = routes[path];
const lang = route?.lang || (path.startsWith('/en/')?'en':'fr');
const alternate = route?.alternate || (lang==='fr'?'/en/':'/');
const header = common['./components/header-'+lang+'.html'];
const footer = common['./components/footer-'+lang+'.html'];
const page = pages['./pages/'+(route?.file||'not-found.html')];

function App(){
  useEffect(() => {
    document.documentElement.lang=lang;
    document.title=route?.title || '404 | SOTUFOMA NEW';
    if (route && !document.head.querySelector('link[rel=canonical]')) {
      const template=document.createElement('template');
      template.innerHTML=route.seo.join('');
      document.head.append(template.content);
    }
    return setupInteractions({lang,path,alternate,slides,routes});
  },[]);
  // The supplied, trusted static export is separated into editable HTML fragments.
  return <div dangerouslySetInnerHTML={{__html:'<div id="read-progress"></div>'+header+page+footer}}/>;
}
createRoot(document.getElementById('root')).render(<App/>);
