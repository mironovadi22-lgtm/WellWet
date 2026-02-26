import React from 'react'
import logo from "./../assets/WellWet.svg"

const FooterComponent = () => {
    return (
        <section className='flex justify-between py-[48px] px-8 mt-8 bg-[#F2F2F2] '>

           
            <div className='w-[597px]'>
                <img src={logo} alt="" className='h-[83px]' />
                <div className='mt-[40px]'>
                    <h2 className='text-[#1C1C1E]/50'>Holistic-корм для собак и кошек.</h2>
                    <h2 className='text-[#1C1C1E]/50'>Натуральный состав и контроль качества на каждом этапе производства.</h2>
                </div>
            </div>
            

            <div className='w-[162px]'>
                <h2 className='font-semibold'>Разделы</h2>
                <ul className='flex flex-col mt-[16px] gap-[5px]'>
                    <li className='text-[14px]'>Продукты</li>
                    <li className='text-[14px]'>О корме</li>
                    <li className='text-[14px]'>Состав</li>
                    <li className='text-[14px]'>Контакты</li>
                    <li className='text-[14px]'>Партнёрам</li>
                </ul>
            </div>
            

        </section>
    )
}

export default FooterComponent

