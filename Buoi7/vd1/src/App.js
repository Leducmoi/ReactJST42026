import logo from './logo.svg';
import './App.css';
import { Component } from 'react';
import { Chao } from './components/Chao';





function Vd1() {
  return <>
        <h1>Chào bợn</h1>
        <h2>Bạn khỏe không</h2>
      </>
}

var Vd2 = function(){
  return <>
      <h1>Hàm vô danh</h1>
  </>
}

var Vd3 = () => {
  return <>
      <h1>Hàm mũi tên</h1>
  </>
}

class Vd4 extends Component {
  render() {
    return (
      <div>
        Đây là ví dụ 4
      </div>
    );
  }
}



function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
        <Vd1></Vd1>
        <Vd2></Vd2>
        <Vd3/>
        <Vd4></Vd4>
        <Chao name="Hùng"></Chao>
      </header>
    </div>
  );
}

export default App;
