import React from 'react'

export const html = () => {

    
 const names = ['a', 'b','c','d','f','g']
 const user = [
    {id: 1, name: 'adan'},
    {id: 2, name: 'adan'},
    {id: 3, name: 'adan'},
    {id: 4, name: 'adan'},
    {id: 5, name: 'adan'},
    {id: 6, name: 'adan'},
 ]

  return (
    <div>
        {names.map((name) => {
            <li key={user.id} >{name}</li>
        })}
    </div>
  )
}
