import React from "react";

const Product = ({setCount}) => {

  return (
    <>
      <div className="flex gap-5 px-4 py-7">
        <div className="bg-red-600 h-[200px] w-[300px] rounded-3xl px-3 py-5">
          <button onClick={()=>setCount((count)=> count + 1)} className="bg-blue-500 rounded px-2 py-5 text-white cursor-pointer">
            Add To Cart
          </button>
        </div>
        <div className="bg-green-600 h-[200px] w-[300px] rounded-3xl px-3 py-5">
          <button onClick={()=>setCount((count)=> count + 1)} className="bg-blue-500 rounded px-2 py-5 text-white cursor-pointer">
            Add To Cart
          </button>
        </div>
        <div className="bg-blue-600 h-[200px] w-[300px] rounded-3xl px-3 py-5">
          <button onClick={()=>setCount((count)=> count + 1)} className="bg-blue-500 rounded px-2 py-5 text-white cursor-pointer">
            Add To Cart
          </button>
        </div>
      </div>
    </>
  );
};

export default Product;
