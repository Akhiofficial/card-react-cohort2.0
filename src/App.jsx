

import { useState } from 'react'
import Card from './components/Card'
import FromForCard from './components/FromForCard'

const App = () => {
  const [cards, setCards] = useState([]);

  const handleFormSubmit = (cardData) => {
    setCards([...cards, cardData]);
  }

  return (
    <div className='min-h-screen w-full bg-black text-white flex flex-col justify-start items-center py-10 overflow-y-auto'>
      <FromForCard handleFormSubmit={handleFormSubmit} />

      <div className='flex flex-row items-center gap-7'>
        {cards.map((user, index) => (
          <Card key={index} user={user} />
        ))}
        {/* Keeping one example card if the list is empty, or better yet, just start empty? 
            User request implies they want to create cards. Let's start with no cards or maybe one default.
            I'll render just the dynamic ones to be clean.
        */}
      </div>
    </div>
  )
}

export default App