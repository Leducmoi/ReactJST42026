import { useState } from 'react';
import './App.css';
import { Footer } from './components/Footer';
import { GiaoDien1 } from './components/GiaoDien1';
import { GiaoDien2 } from './components/GiaoDien2';
import { Header } from './components/Header';
import { Nav } from './components/Nav';
import { Section } from './components/Section';

function App() {
  //khai báo state để sử lí giao diện1,2
  const [trangThai,setTrangThai] = useState(false)

  const hienUI= () => {
    if (trangThai === true) {
      return <GiaoDien2 />
    }
  }

  const doiTrangThai = () => {
    setTrangThai(!trangThai);
  }
  // let sum =0
  // let sum1 = 0
  // let sum2 = 0
  // const num = [1,2,3,4,5,6]
  // for (let i = 0; i < num.length; i++) {
  //   sum += num[i];
  // }
  // console.log(sum)


  // num.forEach(element => {
  //   sum1 += element;
  // });
  // console.log(sum1)

  // sum2 = num.map((x) =>sum2 +x)
  // console.log(sum2);

  return (

    <div>
      <Nav />
      <Header />
      <Section img="assets/img/01.jpg"
        title="For those about to rock..."
        detail={`Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quod aliquid,
                        mollitia odio veniam sit iste esse assumenda amet aperiam exercitationem,
                        ea animi blanditiis recusandae! Ratione voluptatum molestiae adipisci, beatae 
                        obcaecati.`} />
      <Section img="assets/img/02.jpg"
        title="For those about to rock..."
        imagePosition="left"
        detail={`Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quod aliquid,
                        mollitia odio veniam sit iste esse assumenda amet aperiam exercitationem,
                        ea animi blanditiis recusandae! Ratione voluptatum molestiae adipisci, beatae 
                        obcaecati.`} />
      <Section img="assets/img/03.jpg"
        title="For those about to rock..."
        detail={`Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quod aliquid,
                        mollitia odio veniam sit iste esse assumenda amet aperiam exercitationem,
                        ea animi blanditiis recusandae! Ratione voluptatum molestiae adipisci, beatae 
                        obcaecati.`} />

      <div className='container'>
        <div className='row'>
          <GiaoDien1 doiTT = {() => doiTrangThai()} />
          {hienUI()}
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default App;
