import './App.css'


export default function Singers({singer}){
    // console.log(singer)
    return (
        <div className='singer'>
            <h2>Name: {singer.name}</h2>
            <h2>Age: {singer.age}</h2>
        </div>
    )
}