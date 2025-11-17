import Image from 'next/image';
import { plantData } from '../app/data/PlantData';
import calendar from '../public/calendar-outline.svg';
type Plant = typeof plantData.plants[number];
type Task = typeof plantData.tasks[number];

type CardProps = Plant & {
    tasks: Task[];
};

export function PlantCard({ id, name, species, location, imageUrl, acquiredDate, lastWatered, lastFertilized, soilType, potSize, healthStatus, notes, tasks }: CardProps) {
    return (
           <div className='border rounded p-4 m-4 w-25% bg-white shadow-md text-black'>
        <div className='flex flex-col gap-5'>
         <div>
          <div className='flex justify-between items-center mb-4'>
           <div className='flex flex-col justify-between mb-4'>
            <h2 className='text-xl font-bold'>{name}</h2>
           <p>{species}</p>
           </div>
          <div>{healthStatus !== "Healthy" && (
                <div className='p-2 bg-red-600 text-white rounded'>
                    ⚠️ Attention 
                </div>
            )}</div>
            </div>
            <Image src={imageUrl} alt={name} width={400} height={400}  className='rounded'/>  
          <p className='pt-4'>{location}</p>
           
           </div>
           <div>
              <div className='flex flex-row gap-2'>
               <Image src={calendar} alt="Calendar Icon" width={20} height={20} />
                <h3>Upcoming Tasks</h3>
             </div>
               <div className='border rounded border-black'>
                    <div className='flex justify-between px-4 py-2 border-b font-semibold'>
                      
                        <span>Task</span>
                        <span>Due</span>
                    </div>
                    {tasks.map((task, index) => (
                         <div key={task.id} className={`flex justify-between px-4 py-2 ${index !== tasks.length - 1 ? 'border-b' : ''}`}>
                            <span className='text-gray-700 '>{task.type}</span>
                            <span className='text-gray-600'>{task.frequency}</span>
                        </div>
                    ))}
               </div>
            </div>
       </div>
        </div>
    );
}