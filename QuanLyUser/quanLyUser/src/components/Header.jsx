import React from 'react'
import { useState } from 'react'

export const Header = ({ onThayDoiTrangThai, trangThai }) => {


    const hienNutThem= () => {
         return trangThai === true ? 
            <div className="btn btn-info btn-block" onClick={onThayDoiTrangThai}>Thêm mới</div>
            : 
            <div className="btn btn-secondary btn-block" onClick={onThayDoiTrangThai}>Đóng</div>
    }

    return (
        <div>
            <h2 className="text-center">Quản Lý User</h2>
            <div className='row'>
                <div className='col-sm-9'>
                    <form className="d-flex" role="search">
                        <input className="form-control me-2" type="search" placeholder="Nhập từ khóa..." aria-label="Search" />
                        <button className="btn btn-primary btnSearch" type="submit">Tìm</button>
                    </form>
                </div>
                <div className='col-sm-3'>
                    {hienNutThem()}
                </div>
            </div>
        </div>
    )
}
