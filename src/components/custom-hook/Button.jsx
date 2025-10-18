import React from 'react';

const Button = ({data}) => {
    return (
        <div>
            <button className="inline-flex items-center justify-center px-8 py-2 font-sans font-semibold tracking-wide text-white bg-primary  rounded-3xl my-1">
               {data}
            </button>
        </div>
    );
};

export default Button;