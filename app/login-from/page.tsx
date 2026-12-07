import LoginFrom from '@/src/_views/LoginFrom/LoginFrom';
import { Metadata } from 'next';



export const metadata: Metadata = {
    title: "Login form",
    description: "Login form with form validation",
};

function page() {
    return (
        <LoginFrom />
    )
}

export default page