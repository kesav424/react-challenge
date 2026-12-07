import {
    Flame,
    HeartPulse,
    MessageCircle,
    Hash,
    ShoppingBag,
    Briefcase,
    Home,
} from "lucide-react"
import IConsWraper from "./IConsWraper"

const FLOATING_ICONS = [
    {
        id: "flame",
        Icon: Flame,
        posClass: "left-[20%] top-2.5 lg:-top-2.5",
    },
    {
        id: "heart-pulse",
        Icon: HeartPulse,
        posClass: "-left-4 top-[20%] lg:left-4",
    },
    {
        id: "message-circle",
        Icon: MessageCircle,
        posClass: "bottom-[15%] left-[4%] lg:left-[12%]",
    },
    {
        id: "hash",
        Icon: Hash,
        posClass: "bottom-0 left-[40%] lg:left-[30%]",
    },
    {
        id: "shopping-bag",
        Icon: ShoppingBag,
        posClass: "-right-4 top-[36%] lg:right-[10%]",
    },
    {
        id: "briefcase",
        Icon: Briefcase,
        posClass: "right-[10%] top-4 lg:right-[24%]",
    },
    {
        id: "home",
        Icon: Home,
        posClass: "bottom-0 right-[4%] lg:right-[12%]",
    },
]



const AnitaingIcons = () => {


    return (
        <div className="pointer-events-none absolute inset-0 -z-10 h-full w-full">
            {FLOATING_ICONS.map(({ id, Icon, posClass }) => (
                <IConsWraper key={id} className={posClass}>
                    <Icon className="h-5 w-5 lg:h-7 lg:w-7 text-neutral-800" />
                </IConsWraper>
            ))}
        </div>
    )
}

export default AnitaingIcons