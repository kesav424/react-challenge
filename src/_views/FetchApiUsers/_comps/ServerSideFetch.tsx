import { User } from "@/src/_hooks/fetchUser";
import UserCards from "./UserCards";


export async function userDatas(): Promise<User[]> {

    const respose = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!respose.ok) {
        throw new Error('user cant fetch retry somtime')
    }
    const data = respose.json()
    return data;
}

export default async function FetchedDataServerSide() {
    const usersData = await userDatas();
    return (
        usersData.map((item) => (<UserCards key={item.id} {...item} />))
    )

}