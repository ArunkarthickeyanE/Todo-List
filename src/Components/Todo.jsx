
import Todos from './Todos'

function Todo({todo , del }) {

   

  return (
    <div className="container">
        {todo.map((todos , index) => {
            return(
                <Todos todos={todos} index={index} key={todos} del={del} />
            )
        })}
  </div>
  )
}

export default Todo
