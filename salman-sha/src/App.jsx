
import './App.css'
// import Actor from './Actor';
// import Singers from './Singers';
import Books from './Summary';


function App() {
  const actors = ['salman shah', 'Jashim', 'Bappa Raj', 'Anwar', 'Rajjak'];

  const singers = [
    {id :1, name: 'salman', age:30},
    {id :2, name: 'Shuvro Dev', age:20},
    {id :3, name: 'Arijit Singh', age:25},
    {id :4, name: 'Shreya Ghoshal', age:35},
    {id :5, name: 'Ankit Tiwari', age:38}
  ];

const books = [
  {id : 1, name: 'Physics', price: 250},
  {id : 2, name: 'Chemistry', price: 280},
  {id : 3, name: 'Biology', price: 290},
  {id : 4, name: 'math', price: 300},
  {id : 5, name: 'English', price: 200},
]

  return (
    <>
    <h2>Heroes Lists</h2>

    <Books books={books}></Books>
     {/* {
      actors.map((actor)=> <Actor actor={actor}></Actor>)
     } */}

     {/* {
      singers.map(singer =>  <Singers key={singer.id} singer={singer}></Singers>)
     } */}
      
      
    </>
  )
}

export default App
