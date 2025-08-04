import React from 'react'
import Title from '../components/Title';
import NewsletterBox from '../components/NewsletterBox';
import {assets} from '../assets/assets';
const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
        <Title text1={'ABOUT'} text2={'US'} />
      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img src={assets.about_img} alt="" className='w-full md:max-w-[450px]'/>
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>People would be amazed by the ordinary life William and I live. I do my own shopping. Sometimes, when I come away from the meat counter in my local supermarket, I worry someone will snap me with their phone. But I am determined to have a relatively normal life, and if I am lucky enough to have children, they can have one, too.</p>
          <p>I'm much more confident with crypto than with banks or fiat currency because I can actually control it, and the money supply is transparent, stated up front. It makes online shopping a lot easier and a lot safer.</p>
          <b className='text-gray-800'>Our Mission</b>
          <p>The best way to find out what we really need is to get rid of what we don't. Quests to faraway places or shopping sprees are no longer necessary. All you have to do is eliminate what you don't need by confronting each of your possessions properly.</p>
        </div>
      </div>
      <div className='text-xl py-4'>
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>
      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
            <b>Quality Assurance:</b>
            <p className='text-gray-600'>When women are depressed, they eat or go shopping. Men invade another country. It's a whole different way of thinking.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
            <b>Convenience:</b>
            <p className='text-gray-600'>There's a part of me that wants to be known and make a comfortable living but still be able to go grocery shopping. My overall idea of success is having people I want to work with want to work with me.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
            <b>Exceptional Customer Service:</b>
            <p className='text-gray-600'>As a boy, I was known for reciting whole songs after one listen. I've always had a good memory for lyrics. It's weird because I don't have a good memory for other things. I remember lyrics easier than the shopping list.</p>
        </div>
      </div>

      <NewsletterBox />
    </div>
  )
}

export default About
