import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Test = () => {
    const [products , SetProducts] = useState()
    useEffect(() =>{
        axios.get("k").then((res) =>{
            console.log(res.data);
            SetProducts(res.data);
        })
    },[])
  return (
    <div>Test</div>
  )
}

export default Test