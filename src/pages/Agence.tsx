import carl from '../assets/images/photo_2026-01-22_02-19-06.jpg'
import can from '../assets/images/photo_2026-01-22_02-19-37.jpg'
import chantel from '../assets/images/photo_2026-01-22_02-19-44.jpg'
import joel from '../assets/images/photo_2026-01-22_02-19-48.jpg'
import meggie from '../assets/images/photo_2026-01-22_02-19-52.jpg'
import mel from '../assets/images/photo_2026-01-22_02-19-55.jpg'
import mich from '../assets/images/photo_2026-01-22_02-20-01.jpg'
import oliver from '../assets/images/photo_2026-01-22_02-20-05.jpg'

const Agence = () => {
  return (
    <div>
      <div className='section1'>
      <div className='h-[20vw] w-[15vw] rounded-4xl
       absolute top-80 left-[30vw] bg-red-900'>
        <img className='h-full w-full object-cover rounded-4xl' src={carl} alt="" />
      </div>
      <div className='relative font-[font2]'>
      <div className='mt-[50vh]'>
        <h1 className='text-[20vw] text-center uppercase leading-[17vw]'>Soixan7e <br />
        Douze</h1>
      </div>
      <div className='pl-[40%] mt-20'>
        <p className='text-3xl '>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Vel perferendis consequatur libero facere commodi iure atque quibusdam aut pariatur voluptatem obcaecati omnis quae, inventore voluptatum explicabo provident esse qui, corrupti necessitatibus vero praesentium? Ipsam, similique quasi repellendus mollitia excepturi corrupti. Necessitatibus quisquam numquam laborum odit quo dolor distinctio possimus atque!</p>
      </div>
      </div>
    </div>
    <div className='section2 h-screen'>
    </div>
    </div>
  )
}

export default Agence