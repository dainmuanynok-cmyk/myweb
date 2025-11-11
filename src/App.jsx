import React from "react";
import Header from "./component/Header";
import Footer from "./component/Footer";
import teams from "./data/football_teams.js";
import Card from "./component/Card";

function App() {
  return (
    <>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="mt-auto">
          <section className="flex flex-col justify-center bg-gradient-to-r from-red-700 to-orange-500 text-white min-h-full py-37">
            <div className="container mx-auto px-4 text-center py-20">
              <h1 className="text-4xl font-bold mb-4">
                Welcome to Our Website
              </h1>
              <p className="text-2xl mb-8">
                21 Football Teams By Poom
              </p>
              <button className="bg-white text-black py-3 px-8 rounded-full font-semibold hover:bg-red-900 transition hover:text-white">
                Views
              </button>
            </div>
          </section>

          <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold mb-4 text-gray-800">
                   Welcome to Our Website
                  <p className="text-gray-600 text-lg mt-2">
                   21 Football Teams
                  </p>
                </h2>
              </div>

              <div className='flex flex-wrap justify-center gap-14'>
                {teams.map((t) => (
                  <Card 
                  key={t.id}
                  image={t.image}
                  name={t.name}
                  />
                ))}
              </div>
            </div>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;