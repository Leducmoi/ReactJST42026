import React, { useState } from 'react'

export const Form = () => {
    return (
        <div className="col-sm-3">
            <div className="card shadow">
                <div className="card-header bg-primary text-white text-center">
                    <h4>Thêm người dùng</h4>
                </div>
                <div className="card-body">
                    <form>
                        {/* Tên */}
                        <div className="mb-3">
                            <label className="form-label">Tên người dùng</label>
                            <input type="text" className="form-control" placeholder="Nhập tên..." />
                        </div>
                        {/* Số điện thoại */}
                        <div className="mb-3">
                            <label className="form-label">Số điện thoại</label>
                            <input type="text" className="form-control" placeholder="Nhập số điện thoại..." />
                        </div>
                        {/* Quyền */}
                        <div className="mb-3">
                            <label className="form-label">Quyền</label>
                            <select className="form-select">
                                <option value>-- Chọn quyền --</option>
                                <option value="admin">Admin</option>
                                <option value="user">User</option>
                            </select>
                        </div>
                        {/* Nút */}
                        <div className="d-grid">
                            <button type="" className="btn btn-success btn-block">
                                Thêm User
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>

    )
}
