import React from 'react'
import Cart from './cart';
import './task2.css'

export default function Product() {
    const productName = "Smartphone";
    const spec = "Vivo50";
    const price = 35000;
    const offer = "25%";
    const displaySize = "6.7 inches";
    const battery = "5000 mah";
    const rating = "4.4";

    const productName1 = "TV";
    const spec1 = "LED";
    const price1 = 100000;
    const offer1 = "5%";
    const displaySize1 = "50 inches";
    const battery1 = "5000 mah";
    const rating1 = "4.7";

    const productName2 = "AC";
    const spec2 = "Samsung";
    const price2 = 30000;
    const offer2 = "15%";
    const displaySize2 = "2 tonnes";
    const battery2 = "6000 mah";
    const rating2 = "4.1";

        const productName3 = "Sunscreen";
    const spec3 = "Dot and key";
    const price3 = 400;
    const offer3 = "14%";
    const displaySize3 = "500 ml";
    const battery3 = "7000 mah";
    const rating3 = "4.9";

        const productName4 = "Smart Watch";
    const spec4 = "Fastrack";
    const price4 = 3000;
    const offer4 = "45%";
    const displaySize4 = "2 inches";
    const battery4 = "2000 mah";
    const rating4 = "4.9";


  return (
    <div className='product'>
        <Cart productName={productName} spec={spec} price={price} offer={offer} displaySize={displaySize} battery={battery} rating={rating} />
        <Cart productName={productName1} spec={spec1} price={price1} offer={offer1} displaySize={displaySize1} battery={battery1} rating={rating1} />
        <Cart productName={productName2} spec={spec2} price={price2} offer={offer2} displaySize={displaySize2} battery={battery2} rating={rating2} />
        <Cart productName={productName3} spec={spec3} price={price3} offer={offer3} displaySize={displaySize3} battery={battery3} rating={rating3} />
        <Cart productName={productName4} spec={spec4} price={price4} offer={offer4} displaySize={displaySize4} battery={battery4} rating={rating4} />      
    </div>
  )
}
