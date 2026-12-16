import Navbar from "./Components/Navbar"
import Projects from "./Projects"
import Statistics from "./Statistics"
import Top from "./Top"
import Skill from"./Skill"
import Education from "./Education"
import Contact from "./Contact"
import Footer from "./Components/Footer"

function Landing(){
    return(
        <>
        <Navbar/>
        <Top />
        <Statistics/>
        <Projects/>
        <Skill/>
        <Education/>
        <Contact/>
        <Footer/>
        </>
    )
}
export default Landing