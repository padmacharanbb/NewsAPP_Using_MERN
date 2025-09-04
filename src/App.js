import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import NavBar from './components/NavBar';
import News from './components/News';
import { useState } from 'react';

function App() {
  const[Categories,setCategories]= useState('general');
return (
<>
  <NavBar  setCategories= {setCategories}/>
  <News  Categories={Categories}/>
</>
);
}

export default App;
