import { useState } from 'react'

/**
 * 
 * 1. Grocery List Build a grocery list app. 
 * There's a text input and an "Add Item" button. 
 * Typing in the input and clicking the button adds the item to a list rendered below.
 *  The button should be disabled if the input is empty. 
 * Bonus: show a message like "Your list is empty!" when there are no items yet.
 */
let next=0;
function App() {
 
const [itemName,setItemName]= useState('');
const [listItem, setListItem]=useState<string[]>([])

  return (
    <>
    <input placeholder='enter your item' value={itemName} onChange={(e) => setItemName(e.target.value)}/>
    <button onClick={ () => {
      setListItem([
        ...listItem,
        itemName
      ])
      setItemName("");
    }}
    >Add Item</button>
    {listItem.map(item => (
      <li>
        {item}
      </li>
    ))}
      
    </>
  )
}

export default App
