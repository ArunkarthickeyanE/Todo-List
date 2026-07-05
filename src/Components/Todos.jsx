import React from 'react'

function Todos({todos ,del,index}) {
  return (
     <div className="todo">
      <p>{todos}</p>
    <div className="actions">
        <input type="checkbox" />
        <button onClick={()=>del(index)}>Delete</button>
        
      </div>
    </div>
  )
}

export default Todos
