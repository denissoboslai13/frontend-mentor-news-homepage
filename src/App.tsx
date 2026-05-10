import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import './App.css'
import logo from '../assets/images/logo.svg'
import menu from '../assets/images/icon-menu.svg'
import menuClose from '../assets/images/icon-menu-close.svg'
import mobileImage from '../assets/images/image-web-3-mobile.jpg'
import desktopImage from '../assets/images/image-web-3-desktop.jpg'
import retroPcs from '../assets/images/image-retro-pcs.jpg'
import topLaptops from '../assets/images/image-top-laptops.jpg'
import gamingGrowth from '../assets/images/image-gaming-growth.jpg'
import { useMediaQuery } from 'react-responsive';


function App() {
  const [visibility, setVisibility] = useState(false)
  const isDesktop = useMediaQuery({ query: '(min-width: 768px)' });
  const isMobile = useMediaQuery({ query: '(max-width: 767px)' });

  console.log(visibility)

  return (
    <div className='bg-[#fffdfa] relative font-[Inter] min-w-[375px] w-full p-4 overflow-x-hidden flex items-center justify-center'>
      <div className='flex flex-col gap-10 mt-4 mb-8 max-w-[1440px] md:mt-8'>
        <div className='flex flex-row justify-between items-center md:mb-8'>
          <div>
            <img src={logo} alt="" />
          </div>
          {isMobile && (
            <div className='hover:cursor-pointer' onClick={() => setVisibility(p => p == false ? true : false)}>
              <img src={menu} alt="" />
            </div>
          )}
          {isDesktop && (
            <div className='flex flex-row gap-5 text-lg sm:text-xl items-center justify-center h-full text-center sm:gap-6 lg:gap-10 text-[#5d5f79]'>
              <a href="" className='w-min hover:cursor-pointer hover:text-[#f15e50] transition'>Home</a>
              <a href="" className='w-min hover:cursor-pointer hover:text-[#f15e50] transition'>New</a>
              <a href="" className='w-min hover:cursor-pointer hover:text-[#f15e50] transition'>Popular</a>
              <a href="" className='w-min hover:cursor-pointer hover:text-[#f15e50] transition'>Trending</a>
              <a href="" className='w-min hover:cursor-pointer hover:text-[#f15e50] transition'>Categories</a>
            </div>
          )}
        </div>
        <AnimatePresence>
          {visibility && (
            <motion.div className='fixed inset-0 bg-black/50 z-40'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              />
          )}
        </AnimatePresence>
        <AnimatePresence>
          {visibility && (
          <motion.div className='absolute flex flex-col bg-[#fffdfa] p-6 z-1000 top-0 right-0 w-[70%] bottom-0 items-end text-left' onClick={() => setVisibility(p => p == false ? true : false)}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <div className='mt-3'>
              <img src={menuClose} alt="" />
            </div>
            <div className='flex flex-col w-full gap-5 text-xl sm:text-2xl sm:gap-6 mt-25'>
              <a href="" className='w-min'>Home</a>
              <a href="" className='w-min'>New</a>
              <a href="" className='w-min'>Popular</a>
              <a href="" className='w-min'>Trending</a>
              <a href="" className='w-min'>Categories</a>
            </div>
          </motion.div>
        )}
        </AnimatePresence>
        <div className='flex flex-col gap-20 md:gap-x-8 md:grid md:grid-cols-[1fr_1fr_1fr] md:grid-rows-[auto_auto]'>
          <div className='flex flex-col gap-6 items-start md:col-start-1 md:col-end-3'>
            <div className='w-full h-full'>
              <picture>
                <source media="(min-width:768px)" className='w-full h-full object-cover' srcset={desktopImage}></source>
                <img src={mobileImage} alt="" className='w-full h-full object-cover'/>
              </picture>
            </div>
            <div className='md:grid md:grid-cols-[1fr_1fr] md:gap-x-6'>
              <h1 className='text-[2.7rem] text-[#00001a] mt-2 leading-none font-extrabold md:text-[3.2rem] xl:text-[5rem] mb-6 md:mb-0'>The Bright Future of Web 3.0?</h1>
              <div className='flex flex-col items-start text-left justify-around'>
                <p className='text-[#5d5f79] text-[0.95rem] xl:text-[1.3rem] mb-6 md:mb-0'>
                  We dive into the next evolution of the web that claims to put the power of the platforms back into the hands of the people. But is it really fulfilling its promise?
                </p>
                <button className='font-bold tracking-[0.25rem] bg-[#f15e50] py-3 px-7 xl:py-4 xl:px-8 text-sm xl:text-xl md:col-start-2 md:col-end-3 hover:cursor-pointer hover:bg-black hover:text-white transition'>READ MORE</button>
              </div>
            </div>
          </div>
          <div className='flex flex-col gap-4 p-5 xl:gap-2 items-start bg-[#00001a] text-white md:justify-around'>
            <h1 className='font-bold text-[#e9ab53] text-[1.9rem] xl:text-[3rem]'>New</h1>
            <div className='flex flex-col gap-1 border-b border-[#5d5f79] mt-2 w-full'>
              <p className='text-[#fffdfa] font-bold text-[1.3rem] xl:text-[1.6rem] hover:cursor-pointer hover:text-[#e9ab53] transition'>Hydrogen VS Electric Cars</p>
              <p className='text-[#5d5f79] text-[0.94rem] mb-6 xl:text-[1.3rem]'>Will hydrogen-fueled cars ever catch up to EVs?</p>
            </div>
            <div className='flex flex-col gap-1 border-b border-[#5d5f79] mt-2 w-full'>
              <p className='text-[#fffdfa] font-bold text-[1.3rem] xl:text-[1.6rem] hover:cursor-pointer hover:text-[#e9ab53] transition'>The Downsides of AI Artistry</p>
              <p className='text-[#5d5f79] text-[0.94rem] mb-6 xl:text-[1.3rem]'>What are the possible adverse effects of on-demand AI image generation?</p>
            </div>
            <div className='flex flex-col gap-1 mt-2'>
              <p className='text-[#fffdfa] font-bold text-[1.3rem] xl:text-[1.6rem] hover:cursor-pointer hover:text-[#e9ab53] transition'>Is VC Funding Drying Up?</p>
              <p className='text-[#5d5f79] text-[0.94rem] xl:text-[1.3rem]'>Private funding by VC firms is down 50% YOY. We take a look at what that means.</p>
            </div>
          </div>
          <div className='grid grid-cols-[30%_70%] gap-6 pr-6 w-full'>
            <img src={retroPcs} alt="" className='w-full h-full object-cover block'/>
            <div className='flex flex-col justify-evenly sm:justify-center sm:gap-4 xl:gap-2'>
              <p className='text-[#f15e50] font-extrabold text-[1.7rem] leading-8 xl:text-[2.5rem]'>01</p>
              <h1 className='text-[#00001a] font-extrabold text-[1.15rem] xl:text-[1.5rem] hover:text-[#f15e50] hover:cursor-pointer transition'>Reviving Retro PCs</h1>
              <p className='text-[#5d5f79] text-[0.95rem] xl:text-[1.25rem]'>What happens when old PCs are given modern upgrades?</p>
            </div>
          </div>
          <div className='grid grid-cols-[30%_70%] gap-6 pr-6 w-full -mt-10 md:mt-0'>
            <img src={topLaptops} alt="" className='w-full h-full object-cover block'/>
            <div className='flex flex-col justify-evenly sm:justify-center sm:gap-4 xl:gap-2'>
              <p className='text-[#f15e50] font-extrabold text-[1.7rem] leading-8 xl:text-[2.5rem]'>02</p>
              <h1 className='text-[#00001a] font-extrabold text-[1.15rem] xl:text-[1.5rem] hover:text-[#f15e50] hover:cursor-pointer transition'>Top 10 Laptops of 2022</h1>
              <p className='text-[#5d5f79] text-[0.95rem] xl:text-[1.25rem]'>Our best picks for various needs and budgets.</p>
            </div>
          </div>
          <div className='grid grid-cols-[30%_70%] gap-6 pr-6 w-full -mt-10 md:mt-0'>
            <img src={gamingGrowth} alt="" className='w-full h-full object-cover block' />
            <div className='flex flex-col justify-evenly sm:justify-center sm:gap-4 xl:gap-2'>
              <p className='text-[#f15e50] font-extrabold text-[1.7rem] leading-8 xl:text-[2.5rem]'>03</p>
              <h1 className='text-[#00001a] font-extrabold text-[1.15rem] xl:text-[1.5rem] hover:text-[#f15e50] hover:cursor-pointer transition'>The Growth of Gaming</h1>
              <p className='text-[#5d5f79] text-[0.95rem] xl:text-[1.25rem]'>How the pandemic has sparked fresh opportunities.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
