import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import useAuth from "./useAuth";



const useRole = () => {

    const { user, loading } = useAuth()
    // const axiossecure = useAxiosSecure()

    const { data: role, isLoading } = useQuery({
        queryKey: ['role', user?.email],

        queryFn: async () => {

            const { data } = await axios.get(`/users/role/${user?.email}`)

            return data?.role
        }
    })



    if (isLoading) return <LoadingSpinner />
    return { role };
};

export default useRole;