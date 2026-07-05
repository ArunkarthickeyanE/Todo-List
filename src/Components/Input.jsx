


function Input({text , Inputval ,add}) {

return (
     <div className="input-container">
    <input type="text" value={text} onChange={Inputval} placeholder="To-Do"/>
    <button onClick={add}>+</button>
  </div>
  )
}

export default Input
