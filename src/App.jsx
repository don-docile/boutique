import { ListeProduits } from './pages/ListeProduits' ;
import { ListeTransactions } from './pages/ListeTransactions';
import { FormulaireProduit } from './pages/FormulaireProduit';
import { stocker , retrait } from './services/serviceReactProduits';
import { VendreProduit } from './pages/VendreProduit';
import { seConnecter, creerCompter } from './services/serviceAuthReact';
import { Login } from './pages/Login';
import { Logout } from './pages/Logout';
import { AuthFormulaire } from './pages/AuthFormulaire';
import { ListeCoequipiers } from './pages/ListeCoequipiers';
import { Statistique } from './pages/Statistique';
import { effacerProduit } from './services/serviceReactProduits';
import { SupprimerProduit } from './pages/SupprimerProduit';
import { SupprimerTransaction } from './pages/SupprimerTransaction';
import { effacerTransaction } from './services/serviceReactTransactions';


import { Routes, Route , BrowserRouter } from 'react-router-dom' ;

export const App = () => {

    return (

      <BrowserRouter>

          <Routes>
            
            <Route path = "/" element = { <Login callback = { seConnecter } />}/>
            <Route path = "/listeProduits" element = {<ListeProduits/>}/>
            <Route path = "/listeTransactions" element = {<ListeTransactions/>}/>
            <Route path = "/formulaireProduit" element = {<FormulaireProduit callback = { stocker }/>}/>
            <Route path = "/vendreProduit" element = {<VendreProduit callback = { retrait }/>}/>
            <Route path = "/login" element = { <Login callback = { seConnecter } />}/>
            <Route path = "/authFormulaire" element = { <AuthFormulaire callback = {creerCompter}/>}/>
            <Route path = "/listeCoequipiers" element = { <ListeCoequipiers/>}/> 
            <Route path = "/logout" element = { <Logout/>}/>
            <Route path = "/statistique" element = {<Statistique/>}/>
            <Route path = "/supprimerProduit/:id?" element = { <SupprimerProduit callback = {effacerProduit}/>}/>
            <Route path = "/supprimerTransaction/:id?" element = { <SupprimerTransaction callback = {effacerTransaction}/>}/>

        
          </Routes>

      </BrowserRouter>
    )
  
}