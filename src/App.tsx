import Card from "./components/Card"
import Navbar from "./components/Navbar"

function App() {
  const opts = {
    title: "test",
    description: "desc",
  }
  return (
  <div className='font-display flex flex-col gap-10 min-h-dvh pb-5 bg-black'>
    <Navbar></Navbar>
    <main className="bg-black flex flex-col justify-around gap-10 mx-4">
      <h1 className="text-white text-center text-5xl">Hello from Shopify!</h1>
      <p className="text-white text-center"> Trending list</p>
      <div className="grid grid-row-1 justify-center px-10 gap-4 md:grid-cols-2 gap-y-10 lg:grid-cols-3">
        <Card {...opts}></Card>
        <Card {...opts}></Card>
        <Card {...opts}></Card>
        <Card {...opts}></Card>
        <Card {...opts}></Card>
        <Card {...opts}></Card>
      </div>
    </main>
  </div>
  )
}

export default App
