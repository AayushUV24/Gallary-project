import React from 'react'

const Card = (props) => {
  return (
    <div>
        <a href={props.elem.url}>
            <div className='mb-4'>
            <img src={props.elem.download_url} alt="" className='w-64 h-40 object-cover rounded' />
            </div>
            <h2 className='font-bold text-lg'>{props.elem.author}</h2>
        </a>
    </div>
  )
}

export default Card