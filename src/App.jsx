import './App.css';
import './index.css';
import DATA from './data';
import CatList  from './components/CatList';
import { useEffect, useState } from 'react';
import axios from 'axios';
import NewCatForm from './components/NewCatForm';

const petCat = cat => {
  return { ...cat, petCount: cat.petCount + 1};
};

const kbaseURL = 'http://localhost:5000';

const getAllCatsAPI = () => {
  return axios.get(`${kbaseURL}/cats`)
    .then(response => response.data);
};

const convertFromAPI = apiCat => {
  const newCat = {
    ...apiCat,
    caretaker: apiCat.caretaker ? apiCat.caretaker : 'Unknown',
    caretakerId: apiCat.caretaker_id ? apiCat.caretaker_id : null,
    petCount: apiCat.pet_count
  };

  delete newCat.pet_count;
  delete newCat.caretaker_id;
  return newCat;
};

const petCatAPI= (id) => {
  return axios.patch(`${kbaseURL}/cats/${id}/pet`);
};

const unregisterCatAPI = (id) => {
  return axios.delete(`${kbaseURL}/cats/${id}`);
};

const createCatAPI = (data) => {
  return axios.post(`${kbaseURL}/cats`, data)
  .then((result) => {
    return convertFromAPI(result.data);
  });
};

function App() {
  const [catData, setCatData] = useState([]);

  const getAllCats = () => {
    return getAllCatsAPI()
      .then( cats => {
        const convertedCats = cats.map(convertFromAPI);
        setCatData(convertedCats);
      });
  };

  const handlePetCat = (id) => {
    return petCatAPI(id)
      .then(() => {
        setCatData(catData => {
          return catData.map(cat => cat.id === id ? petCat(cat) : cat);
        });
      });
  };

  const calcTotalPets = (catData) => {
    return catData.reduce((total, cat) => {
      return total + cat.petCount;
    }, 0);
  };

  const unregisterCat = (id) => {
    return unregisterCatAPI(id)
      .then(() => {
        setCatData(catData => {
          return catData.filter(cat => cat.id !== id);
        });
      });
  };

  const handleNewCat = (data) => {
    createCatAPI(data)
      .then(newCat => {
        setCatData(catData => [...catData, newCat]);
      });
  };


  const totalPetTally = calcTotalPets(catData);

  
  useEffect(() => {
    getAllCats();
  }, []);
  return (
    <>
      <h2> Total Number of Pets Across All Kitties: { totalPetTally} </h2>
      <NewCatForm onNewCat={handleNewCat} />
      <CatList cats={catData} onPetCat={handlePetCat} onUnregisterCat={unregisterCat}/>
    </>
  );
}

export default App;
