import { Hero } from "./components/hero"
import { CardsContainer } from "./cards-container"

function App() {

  return (
    <main className="font-Poppins flex justify-center text-gray-500">
      <section className="w-[296px] my-[80px] xl:w-[1100px]">
        <Hero />
        <CardsContainer />
      </section>
    </main>
  )
}

export default App 
