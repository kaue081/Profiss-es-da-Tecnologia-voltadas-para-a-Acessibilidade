import Link from "next/link";

export default function Sidebar(){
    return(
        <div>

        <nav className="flex flex-col gap-2 text-center ">
          
                  <Link href="/" className='text-black text-2xl rounded-md hover:bg-gray-400 hover:text-white font-bold py-3'>
                  HOME
                  </Link>

                  <Link href="/assunto" className='text-black text-2xl rounded-md hover:bg-gray-400 hover:text-white font-bold py-3 '>
                  ASSUNTO
                  </Link>
          
                  <Link href="/equipe" className='text-black text-2xl rounded-md hover:bg-gray-400 hover:text-white font-bold py-3'>
                    EQUIPE
                  </Link>
                  

                </nav>
        </div>
    );
}