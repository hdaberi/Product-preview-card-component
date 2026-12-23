import './App.css'
import Card from './component/Card'
const cardDetail = [{
    category: "Perfume",
    title: 'Gabrielle Essence Eau De Parfum',
    description: 'A floral,solar and voluptuous interpretation composed by Oliver Polge,Perfumer-Creator for the House of CHANEL.',
    priceCurrent: 149.99,
    originalPrice: 169.99
}]
function App() {
    return (

        <main className="container">
            <Card cardDetail={cardDetail} />
        </main>
    )
}

export default App