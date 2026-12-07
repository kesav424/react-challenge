
import TodoList from '@/src/_views/TodoList/TodoList';
import { Metadata } from 'next';


export const metadata: Metadata = {
    title: "To-do list App",
    description: "To-do list App using usereducer provider",
};

function page() {
    return (
        <TodoList />
    )
}

export default page