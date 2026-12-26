import { Route, Routes, useParams } from "react-router-dom";
import Footer from "./Components/Footer/footer";
import Navbar from "./Components/Navbar/navbar";
import ScrollToTop from "./Components/ScrollToTop";
import Home from "./Pages/Home/home";
import NotFound from "./Pages/NotFound/notfound";
import Project from "./Pages/Project/project";

function RutaProyecto() {
    const { slug } = useParams();
    return <Project key={slug} />;
}

function App() {
    return (
        <>
            <a className="pb-skip" href="#main">
                Saltar al contenido
            </a>
            <ScrollToTop />
            <Navbar />
            <main id="main">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/proyectos/:slug" element={<RutaProyecto />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </main>
            <Footer />
        </>
    );
}
export default App;
