import React from "react"
import Header from "./components/Header/Header"
import Filter from "./components/Filters/Filter"
import CardsSide from "./components/CardSide/CardsSide"
function App() {


  return (
    <>
      <Header/>
      <div className="flex good mx-auto gap-5 mt-[70px]">
        <Filter/>
        <CardsSide/>
      </div>
    </>
  )
}

export default App
