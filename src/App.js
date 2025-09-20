
import { PortfolioProvider } from "./context/PortfolioContext";
import Main from './layout/Main'
function App() {
  return (
    <PortfolioProvider>
      <Main/>
     </PortfolioProvider>
  );
}

export default App;
