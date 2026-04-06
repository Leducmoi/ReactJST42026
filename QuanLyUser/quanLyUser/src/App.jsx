import { useState } from 'react'

import './App.css'
import { Header } from './components/Header'
import { TableList } from './components/TableList'
import { Form } from './components/Form'

function App() {
  const [trangThai,setTrangThai] = useState(true)
  
  
      const hienNutThem= () => {
           return trangThai === true ? 
              <div className="btn btn-info btn-block" onClick={thayDoiTrangThai}>Thêm mới</div>
              : 
              <div className="btn btn-secondary btn-block" onClick={thayDoiTrangThai}>Đóng</div>
      }
  
      const thayDoiTrangThai = () => {
          setTrangThai(!trangThai)
      }
  
  return (
    <div className='container'>
      
      <Header onThayDoiTrangThai={thayDoiTrangThai} 
              trangThai={trangThai}/>

      <div className='row mt-3'>
        <TableList/>
        {trangThai === false ? <Form /> : null}
      </div>

    </div>
  )
}

export default App
