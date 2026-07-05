import Input from './Components/Input'
import Todo from './Components/Todo'
import './App.css'
import React,{useState} from 'react'

function App() {
 const [text,setText] = useState('')
 const [todo,setTodo] = useState([])
 const [edit,setEdit] = useState([])


 function Inputval(e){
  setText(e.target.value)
 }

 function add(){
  if(text!=''){
    setTodo((prevtodo) =>[...prevtodo , text]);
    setText('');
  }
}

function del(index){
  setTodo((prevtodo) => prevtodo.filter((_, i) => i !== index))
}



  return (
   <main>
  <h1>To Do List</h1>

  <Input text={text} Inputval={Inputval} add={add}/>
  <Todo todo={todo} del={del} edit={edit}/>

</main>
    
  )
}

export default App
