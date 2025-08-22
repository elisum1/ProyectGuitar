import { useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Guitar from './components/Guitar.jsx';   
import { componentes } from './data/db.js';
import './index.css';

function App() {

   const initialCart = () => {
    const localStorageCart = localStorage.getItem('car');
   return localStorageCart ? JSON.parse(localStorageCart) : [];
   };

    const [data] = useState(componentes);
    const [car, setCar]= useState(initialCart);


 useEffect( () => {
localStorage.setItem('car', JSON.stringify(car))
 }, [car]);



    function addToCar(item) {
      const itemExist = car.findIndex(guitar => guitar.id === item.id)
     if(itemExist !== -1){
      const newCar = [...car]
      newCar[itemExist].quantity++ 
      setCar(newCar)
      console.log('el item ya existe')
     } else {
       item.quantity = 1
       setCar([...car, item]) 
      console.log('agregando Item')
      
     }
    
    };


    function deleteItem(id) {
      setCar(prevCar => prevCar.filter(guitar => guitar.id !== id))
      console.log('eliminando item', id);
      
    };

    function clearCar() {
      setCar([]);
      
    };

    function incrementQuantity(id) {
     const updateCar = car.map(item => {
      if(item.id === id && item.quantity < 10) {
        return {
          ...item, 
          quantity: item.quantity + 1
        }
      }
      return item
     })
     setCar(updateCar)
     
    };

    function decrementQuantity(id) {
      const updateCar = car.map(item => {
        if(item.id === id && item.quantity > 1) {
          return {
            ...item, 
            quantity: item.quantity - 1
          }
        }
        return item
       })
       setCar(updateCar)
       
    };

  return (
    <> 
     <Header
      car={car}
      deleteItem={deleteItem}
      incrementQuantity={incrementQuantity}
      decrementQuantity={decrementQuantity}
      clearCar={clearCar}
     />
    <main className="container-xl mt-5">
        <h2 className="text-center">Nuestra Colección</h2>

        <div className="row mt-5">
            {data.map((guitar)=>{
                return (
                  <Guitar 
                  guitar={guitar}
                  key={guitar.id}
                    addToCar={addToCar}
                  />
                )
            })}
         
            <div className="col-md-6 col-lg-4 my-4 row align-items-center">
                
            </div>
        </div>
    </main>


    <footer className="bg-dark mt-5 py-5">
        <div className="container-xl">
            <p className="text-white text-center fs-4 mt-4 m-md-0">GuitarLA - Todos los derechos Reservados</p>
        </div>
    </footer>

      
    </>
  )
}

export default App;
