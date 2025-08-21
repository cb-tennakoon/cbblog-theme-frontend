import Link from "next/link";

export function Header(){
    return (
        <div className="flex justify-between mb-[66px] content-center">
            <div className="font-bold text-2xl">
                <Link href={'/'}>Lite.</Link>
            </div>
             <nav></nav>
        </div>
       
    )
}