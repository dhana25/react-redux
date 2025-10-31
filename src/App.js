import './App.css';
import Productcontainer from './Component/Productcontainer';
import { Provider } from 'react-redux';
import store from './Redux/store';
import Product from './Component/Product';
import Payloadaction from './Component/Payloadaction';
import Imgcontainer from './Component/Imgcontainer';

function App() {
  return (
    <Provider store={store}>
    <div className="App">
      {/* <Productcontainer></Productcontainer>
      <Product></Product> */}
      {/* <Payloadaction></Payloadaction> */}
      <Imgcontainer></Imgcontainer>
    </div>
    </Provider>
  );
}

export default App;
