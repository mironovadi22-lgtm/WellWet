import React from 'react'
import Logo from "./../assets/WellWet.svg"

const HeaderComponent = () => {
    return (
        <section className='flex justify-between px-8 mt-8'>
            <div className=''>
                <img src={Logo} alt="" className='h-[35px]'/>
            </div>

            <div className='flex gap-[20px]'>
                <button className='bg-[#F3F4F6] rounded-[12px] px-[32px] py-[16px] text-[16px] cursor-pointer'>Войти</button>
                <button className='bg-[#06B2D3] text-[#FFFFFF] rounded-[12px] px-[32px] py-[16px] text-[16px] cursor-pointer'>Регистрация</button>
            </div>

        </section>
    )
}

export default HeaderComponent


