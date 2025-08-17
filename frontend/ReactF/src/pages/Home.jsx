import React, { useState } from 'react'
import Header from '../components/layout/Header'
import Product from '../components/common/Product'
import { Button } from 'reactstrap';

function Home() {

 const productName="Samsung";

 const products=["Iphone", "Samsung", "Xiomi", "Nokia"];

 const [num, setNum]=useState(3);

 const increment =()=>{
    
    if(num==10)
    {
        return;
    }

    setNum(num +1)
 }

 const decrement =()=>{
   
    if(num==0)
    {
        return;
    }

    setNum(num -1)
 }

    return (
        <div>
           
            <mean>
                <section id='product'>
                    <div className="container">
                        <h1 className='text-center my-4'>Products</h1>

                        <div className="row">

                          {
                            products.map(function(item, i)
                        {
                            return  <div className="col-3">
                                <Product  test={item}/>
                            </div>
                          
                        })
                        }
                           
                        </div>
                        <h1>{num}</h1>
                        <Button onClick={increment} color='success my-3'>   +   </Button>
                        <Button onClick={decrement} color='warning  my-3 m-3'>   -   </Button>
                    </div>
                </section>
            </mean>
            <footer></footer>
        </div>
    )
}

export default Home