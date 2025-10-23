import { BrowserRouter as Router, Route, Routes } from 'react-router';
import Header from './components/Header';
import Feedbacklist from './components/Feedbacklist';
import Feedbackstats from './components/Feedbackstats';
import Feedbackform from './components/Feedbackform';
import Aboutpage from './pages/Aboutpage';
import Abouticonlink from './components/Abouticonlink';
import { FeedbackProvider } from './context/Feedbackcontext';



function App() {
    return (
    <FeedbackProvider>
    <Router>
     <Header text='Feedback UI' bgColor='red' textColor='blue'/>
      <div className='container'>
        <Routes>

          <Route exact path='/' element={
            <>
               <Feedbackform />
               <Feedbackstats />
               <Feedbacklist />
            </>
          }>
          </Route>

          <Route path='/about' element={<Aboutpage />} />

        </Routes>
        <Abouticonlink />
      </div>
    </Router>
    </FeedbackProvider>
    )
}
export default App