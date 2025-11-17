import { plantData } from "../../data/PlantData";
import Image from "next/image";
import Link from "next/link";

export default function DetailsPlant({
  params,
}: {
  params: { id: string };
}) {
  const { id } = params;
  const plant = plantData.plants.find((item) => item.id === id);
   const tasks = plantData.tasks.filter((task) => task.plantId === id);

  return (
    <>
    
     <div className="text-black bg-white   mx-auto">
    
      <header className="border-b border-gray-300 pb-4 p-6 mb-6 pl-60 pr-60">
        <Link href="/plant-list" className="text-black text-sm">
          ⬅️ Back to Dashboard
        </Link>
        <div className="flex items-center gap-4 mt-4">
          <div className="p-3 bg-green-400 rounded w-12 h-12 flex items-center justify-center">
            <Image
              src={plant?.imageUrl ?? "/leaf-outline.svg"}
              alt={plant?.name ?? "Plant"}
              width={20}
              height={20}
            />
          </div>
          <div>
            <h1 className="text-2xl font-bold">{plant?.name}</h1>
            <p className="text-gray-600">{plant?.species}</p>
          </div>
          <div className="ml-auto">
            {plant?.healthStatus === "Healthy" ? (
              <div className="p-2 bg-green-600 text-white rounded">
                ✅ Healthy
              </div>
            ) : (
              <div className="p-2 bg-red-600 text-white rounded">
                ⚠️ Attention
              </div>
            )}
          </div>
        </div>
      </header>
     <div className="flex justify-center">
 <div className="flex flex-row gap-50">
      <div className="flex flex-col gap-20">
      <div className="">
        <Image
           src={plant?.imageUrl ?? "/Snake Plant.webp"}
          alt={plant?.name ?? "Plant"}
          width={400}
          height={400}
          className="rounded border border-black"
        />
      </div>

      
          
        <div className="border rounded p-4 shadow-sm ">
          <h3 className="font-semibold mb-2">Notes</h3>
          <p className="text-sm">{plant?.notes}</p>
        </div>
       </div>
       <div className="flex flex-col gap-20">
        <div className="border rounded p-4 shadow-sm">
          <h3 className="font-semibold mb-2">Plant Information</h3>
          <ul className="text-sm space-y-1">
            <li className="border rounded border-black p-4">
              <strong>Age:</strong> {plant?.acquiredDate}
            </li>
            <li className="border rounded border-black p-4">
              <strong>Last Watered:</strong> {plant?.lastWatered}
            </li>
            <li className="border rounded border-black p-4">
              <strong>Last Fertilized:</strong> {plant?.lastFertilized}
            </li>
            <li className="border rounded border-black p-4">
              <strong>Pot Size:</strong> {plant?.soilType}, {plant?.potSize}
            </li>
          </ul>
        </div>
      

      
      <div className="border rounded p-4 shadow-sm">
        <div className="flex items-center gap-2 mb-2">
          <Image  src={plant?.imageUrl ?? "/calendar-outline.svg"}
          alt={plant?.name ?? "Plant"}
          width={20}
          height={20}
          className="rounded border border-black"/>
          <h3 className="font-semibold">All Tasks</h3>
        </div>
        <div className="border rounded border-black">
          <div className="flex justify-between px-4 py-2 border-b font-semibold">
            <span>Task</span>
            <span>Due Date</span>
            <span>Frequency</span>
          </div>
          {tasks.map((task, index) => (
            <div
              key={task.id}
              className={`flex justify-between px-4 py-2 ${
                index !== tasks.length - 1 ? "border-b" : ""
              }`}
            >
              <span className="text-gray-700">{task.type}</span>
              <span className="text-gray-600">{task.dueDate}</span>
              <span className="text-gray-600">{task.frequency}</span>
            </div>
          ))}
        </div>
      </div>
   </div>
   </div>
   </div>
    </div>
   
    </>
  );
}
