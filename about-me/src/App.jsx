import React from 'react'

function App() {
  return (
    /*
      As you may have noticed, all CSS is within the "className" attribute.
      This is how you incorporate Tailwind in any element!
    */
   
    <>
      <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
        Hover Me
      </button>
    </>
  )
}

export default App;
