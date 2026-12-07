import React, { FC, JSX } from 'react'
import Card from '../../Counter/_components/Card';
import Title from '@/src/_components/Title';

export type UserCards = {
    name: string;
    username: string;
    email: string;
    website?: string;
    phone?: string
}

const UserCards: FC<UserCards> = (props): JSX.Element => {
    console.log(props);
    const { name, username, email, website = "", phone = "" } = props;
    return (
        <Card>
            <Title tag='h4'>
                Name : <span className='text-[1rem]'>{name}</span>
            </Title>

            <Title tag='h6'>
                User name : <span>{username}</span>
            </Title>

            <a className='cursor-pointer hover:opacity-50'>
                Email : <span className='text-[1rem]'>{email}</span>
            </a>

            {/* website  */}
            {
                website && (
                    <a className='block cursor-pointer hover:opacity-50' href={website}>Website : <span className='text-[1rem]'>{website}</span>

                    </a>
                )
            }
            {/* phone  */}
            {
                phone && (
                    <a className='block cursor-pointer hover:opacity-50' href={`tel:+${phone.split(" ")[0]}`}>

                        Phone number :  <span className='text-[1rem]'>{phone.split(" ")[0]}</span>

                    </a>
                )
            }
        </Card>
    )
}

export default UserCards