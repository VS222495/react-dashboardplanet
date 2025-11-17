import {plantData} from '../app/data/PlantData';
import {PlantCard} from './PlantCard';
import Link from "next/link";



export function PlantCardList() {
    return (
        <div className='flex flex-wrap justify-center'>   
           {plantData.plants.map((plant) => {
              
              const plantTasks = plantData.tasks.filter(task => task.plantId === plant.id);
                return (
                  <Link key={plant.id} href={`/plant/${plant.id}`}>
                    <PlantCard {...plant} tasks={plantTasks} />
                  </Link>
                );
           })}
                     
        </div>
    );
}