import React from 'react'
import Card from './component/card'
import Button from './component/Button'

const App = () => {
  const users = ['Anurag','Anubhav','Sonu','Rinku']
  return (
    <div className='p-4 h-screen bg-black'>
      {users.map(function(elem){
        return <Card user={elem}/>
      })}
      <Button text='Buy Know'/>
    </div>
  )
}

export default App
 