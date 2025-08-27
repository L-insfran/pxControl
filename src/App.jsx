import './App.css';
import { BenefitsComponent } from './components/BenefitsComponent';
import { ContactComponent } from './components/ContactComponent';
import { FooterComponent } from './components/FooterComponent';
import { HeaderComponent } from './components/HeaderComponent';
import { ServicesComponent } from './components/ServicesComponent';

function App() {
 

  return (
    <div className="font-sans text-gray-800">
      <HeaderComponent />
      <ServicesComponent />
      <BenefitsComponent />
      <ContactComponent />
      <FooterComponent /> 
    </div>
  )
}

export default App
