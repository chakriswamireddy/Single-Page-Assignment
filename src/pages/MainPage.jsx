import React from 'react'

function MainPage() {

    const charcs = [
        {label:'Area', value: '19.5 acres' , icon: './icons/arrow-v.png'},
        {label:'Location', value: 'Kongara kalan' ,icon: './icons/pin.png'},

        {label:'Type', value: '4BHK Villas',icon: './icons/Mask group (5).png' },

        {label:'Total Villas', value: '163',icon: './icons/Mask group (4).png' },
        {label:'Plot area', value: '292-351 sq.Yds',icon: './icons/Mask group (3).png' },
        {label:'Villa area', value: '3,807-4,927 Sft',icon: './icons/Mask group (2).png' },
        {label:'Structure', value: 'G+2' ,icon: './icons/Mask group.png'},
        {label:'Clubhouse', value: '30,000 Sft',icon: './icons/Mask group (1).png'},
    ]

  return (
    <div className='py-[81px] px-[101px] bg-[#F2F6F8] -gray-700 -2 ' >
        <div className=' text-yellow-500 px-[24px] py-[12px] bg-white  w-max  rounded-xl border ' > Villa Specifications</div>
        <div className=' flex flex-col lg:flex-row justify-between gap-4 pt-[27px] ' >
            <div   >

            <p className='text-left break-words tracking-[0.5px] leading-[56px] font-comorat font-bold text-[28px] lg:text-[48px] ' >
            4BHK Gated Villa  <br />
            Community in Adibatla
            </p>
            <p className='text-gray-400 text-[24px] mt-[12px] tracking-[0.5%] leading-[34px] ' > Searching for 4 BHK villas for sale in Hyderabad that
            feel <br /> spacious and soulful? Look no further. </p>

            <div className='grid grid-cols-1 pt-[34px] lg:grid-cols-2 -gray-700 gap-[23px]   ' >
                {charcs.map(item => (
                    <div className=' animate__animated animate__slideInLeft flex gap-3 items-center border border-gray-400 rounded-xl max-w-[330px] px-[17px] py-[16px] ' >
                        <img className='size-[60px] rounded-[10px] p-4 bg-[#09404D]'  src={item.icon} />
                        <div className='flex flex-col items-start gap-[3px] *:m-0   ' >
                            <p className=' text-[26px]  font-medium  ' > {item.label} </p> 
                            <p className=' text-[26px]  text-[#CD9C40] font-medium ' > {item.value} </p> 

                        </div>
                    </div>
                ))}
            </div>
            </div>
            <div className='flex flex-col justify-center gap-4 *:rounded-[20px] 
            *:shadow-md *:w-full *:h-full *:animate__animated *:animate__bounce ' >
                <img className='animate__animated animate__fadeIn'  src={'/c4.png'}  alt='c4'/>
                <img className='animate__animated animate__fadeIn' src={'/Villa.png'}  alt='c4'/>




            </div>
        </div>
 
    </div>
  )
}

export default MainPage