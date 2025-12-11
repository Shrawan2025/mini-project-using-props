import { IoBookmarkOutline } from "react-icons/io5";

function Card(props) {
    
  return (
    <div>
         <div className="card bg-white w-[350px] p-[30px] m-6 rounded-4xl">

        <div className="top flex items-center justify-between">
          <img className="h-10 rounded-[50%] w-10 border-2 p-1 border-[#caaaaa]" src={props.logo} alt="" />
          <button className="flex rounded-lg bg-[#ece7e7] border border-zinc-400 p-1 shadow-2xl text-sm">Save <span className="mt-1 pl-1"><IoBookmarkOutline /></span></button>
        </div>

        <div className="center mt-4 mb-28">
          <h3 className='text-xl font-semibold'>{props.company} <span className="text-xs text-zinc-400">{props.days}</span></h3>
          <h2 className="mt-2 text-xl font-bold mr-20">{props.post}</h2>
          <div className="flex gap-2 mt-3">
            <h4 className="bg-gray-200 text-black w-fit h-fit px-2 rounded-lg">{props.tag1}</h4>
            <h4 className="bg-gray-200 text-black w-fit h-fit px-2 rounded-lg">{props.tag2}</h4>
          </div>
        </div>

        <div className="buttom mt-6 mb-2 border-t-2 border-[#e4dbdb]">
          <div className=" mt-8 flex justify-between">
            <div>
              <h3 className="text-black text-xl font-semibold">{props.pay}</h3>
              <p className="text-sm text-zinc-400">{props.location}, Nepal</p>
            </div>
            <button className="bg-black text-white w-fit h-fit py-1 px-2 rounded-lg">Apply Now</button>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Card