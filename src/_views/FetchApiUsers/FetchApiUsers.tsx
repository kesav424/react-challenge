

import Title from "@/src/_components/Title";
import CientFetchUser from "./_comps/CientFetchUser";
import FetchedDataServerSide from "./_comps/ServerSideFetch";
import { Suspense } from "react";


const FetchApiUsers = () => {
    return (
        <div className="p-4">
            <Title tag="h2">User List of server side side fetch</Title>
            <Suspense fallback={<p>loading</p>}>
                <FetchedDataServerSide />
            </Suspense>
            <Title tag="h2" >User List of client side fetch</Title>
            <CientFetchUser />
        </div>
    );
};

export default FetchApiUsers;