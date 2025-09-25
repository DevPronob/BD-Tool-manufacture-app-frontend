import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({items}) => {
    const navigate =useNavigate()
    const nagivateToDetail = id=>{
      console.log(id)
      navigate(`/tool/${id}`)
    }
    return (
        <div className='mt-[30px]'>
            
<div className="w-full h-[480px] max-w-xs bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 flex flex-col justify-between">
  <a href="#">
    <img
      className="p-8 h-[220px] w-[83%] object-contain rounded-t-lg mx-auto"
      src={items.img}
      alt="product image"
    />
  </a>
  <div className="px-5 pb-5 flex flex-col justify-between flex-grow">
    <a href="#">
      <h5 className="text-xl font-semibold tracking-tight text-gray-900 dark:text-white line-clamp-2">
        {items.name}
      </h5>
    </a>
    <div className="flex items-center mt-2.5 mb-5">
      {/* ⭐ ratings kept same */}
      <span className="bg-blue-100 text-blue-800 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded dark:bg-blue-200 dark:text-blue-800 ml-3">
        5.0
      </span>
    </div>
    <div className="flex items-center justify-between">
      <span className="text-3xl font-bold text-gray-900 dark:text-white">
        ${items.price}
      </span>
      <button
        onClick={() => nagivateToDetail(items._id)}
        className="cursor-pointer flex items-center justify-center rounded-md bg-slate-900 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-blue-300"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="mr-2 h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 
            2.293c-.63.63-.184 1.707.707 1.707H17m0 
            0a2 2 0 100 4 2 2 0 000-4zm-8 
            2a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
        Details
      </button>
    </div>
  </div>
</div>


        </div>
    );
}

export default ProductCard;
