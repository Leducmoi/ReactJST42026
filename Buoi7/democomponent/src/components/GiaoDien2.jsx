import React from 'react'

export const GiaoDien2 = (props) => {
    return (
        <div className='col-sm-6'>
            <h2>Giao diện 2</h2>
            <div className="card" style={{ width: '18rem' }}>
                <img className="card-img-top" src="..." alt="Card image cap" />
                <div className="card-body">
                    <h5 className="card-title">Card title</h5>
                    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                    <div className="btn btn-primary" onClick={() => props.doiTT}>Go somewhere</div>
                </div>
            </div>
        </div>
    )
}
