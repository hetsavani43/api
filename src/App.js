import { useEffect, useState } from 'react';
import './App.css';
import axios from 'axios';
import Ueffect from './Component/Ueffect';

function App() {

  const [allpost,setallpost]=useState([]);

  // fetch('https://jsonplaceholder.typicode.com/posts')
  //   .then(res => res.json())
  //   .then(data=>setallpost(data))

    useEffect(()=>{
      // axios.get('https://jsonplaceholder.typicode.com/posts')
      // .then(response=>{
      //   setallpost(response.data)
      // })
      // .catch((er)=>{
      //     console.error('Error');
      // })
    })

    const alldata = () => {
      axios.get('https://jsonplaceholder.typicode.com/comments')
      .then(response=>{
        console.log(response.data)
      })
      .catch((er)=>{
          console.error('Error');
      })
    }
      
  return (
    <div className="App">

      <button type="button" onClick={alldata}>Load Data</button>

      <table border={1} cellPadding={10} cellSpacing={0}>
        <thead>
          <tr>
            <th>#</th>
            <th>Title</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          {
            allpost.map((val,i)=>{
              return(
                <tr key={i}>
                  <th>{val.id}</th>
                  <td>{val.title}</td>
                  <td>{val.body}</td>
                </tr>
              )
            })
          }
        </tbody>
      </table>

      <Ueffect />

    </div>
  );
}

export default App;
