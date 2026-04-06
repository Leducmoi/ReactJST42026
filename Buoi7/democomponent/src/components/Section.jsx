import React, { useState } from 'react'

export const Section = (props) => {
    const orderImg = props.imagePosition === 'left' ? 'order-lg-1' : 'order-lg-2';
    const orderText = props.imagePosition === 'left' ? 'order-lg-2' : 'order-lg-1';
    //khai báo state
    const [trangThai, setTrangThai] = useState(true);
    const doiTrangThai = () => {
        setTrangThai(!trangThai);
    }
    //Hàm thay đổi giao diện hiện form
    const hienForm = () => {
        if(trangThai === true ){
            return (
                <div className="form-row">
                    <div className="col">
                        <input type="text" className="form-control" placeholder="First name" />
                    </div>
                    <div className="col">
                        <div className="btn btn-danger" onClick={()=>doiTrangThai()}>Nút 1</div>
                    </div>
                </div>
            )
        } else {
            return (
                <div className='row'>
                    <div className='col-sm-4'>
                        <div className="btn btn-warning" onClick={()=> doiTrangThai()}>Nút 2</div>
                        <div className="btn btn-info" onClick={()=> doiTrangThai()}>Nút 3</div>
                    </div>
                </div>
            )
        }
    }


    return (
        <section id="scroll">
            <div className="container px-5">
                <div className="row gx-5 align-items-center">
                    <div className={`col-lg-6 ${orderImg}`}>
                        <div className="p-5"><img className="img-fluid rounded-circle" src={props.img} alt="..." /></div>
                    </div>
                    <div className={`col-lg-6 ${orderText}`}>
                        <div className="p-5">
                            <h2 className="display-4">{props.title}</h2>
                            <p>{props.detail}</p>
                            {hienForm()}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}