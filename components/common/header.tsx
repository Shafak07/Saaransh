import  Link  from 'next/link';
import { FileText } from 'lucide-react';

export default function Header() {
    return (<nav className="container nav flex items-center justify-between py-4 lg:px-8 px-2 mx-auto">
        <div className='flex lg: flex-1'>
            <FileText size={28} className='w-5 h-5 lg:w-8 lg:h-8 text-red-600 hover:rotate-12 transform transition duration-200 ease-in-out'/>
            <Link href="/">Sommaire</Link></div>

        <div>
            <Link href="#/pricing">Pricing</Link>
        </div>

        <div>
            <Link href="/Signup">Sign Up</Link>
        </div>
    </nav>
    );
}