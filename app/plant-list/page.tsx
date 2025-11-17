import { PlantCardList } from '../../components/PlantCardList';
import planticon from '../../public/leaf-outline.svg';
import calendar from '../../public/calendar-outline.svg';
import Image from "next/image";



export default function Home() {
  
  return (
 <> 
  
 <header className='border-b border-gray-300 flex container p-5 pl-20'>
      <div>  
  <div className='flex flex-row gap-4'>
  <div className="p-4 bg-green-400 rounded w-12 h-12  "><Image src={planticon} alt="Plant Icon" width={20} height={20} className="" /></div>
  <div className='flex flex-col '>
  <h1 className='text-black text-3xl font-bold p-4'>Plant Care Dashboard</h1>
  <p className='text-gray-500'>Nurture your green companions with love and attention</p>
  </div>
  </div>
  
 </div>
  </header>
  <div className='[background-color:#f5f3f0] min-h-screen '>
  <div>
    <div className='p-5 pl-20 text-black'>
    <div className='text-2xl font-bold'>Your Plants</div>
    <div className='text-gray-500'>5 plants + 12 upcoming tasks</div>
     </div>
  </div>
    <div className=''>
    <PlantCardList />
   </div>
    </div>

      
      </>
  );
}