import React from 'react';
import bookImage from '../../assets/books.jpg'
const Banner = () => {
    return (
        <div className='flex justify-around items-center  gap-10 '>
            <div className='flex-1'>
                <h1 className='text-4xl mb-10'>Books to freshen up your bookshelf</h1>
                <button className='btn btn-primary'>View The List</button>
                </div>
            <div className='flex-1 py-10 '>
                <img className='rounded-xl' src={bookImage} alt="" />
            </div>
        </div>
    );
};

export default Banner;