import { useNavigate } from "react-router-dom";
import { logout as logoutApi} from "../../services/apiAuth";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useLogout(){
    const navigate = useNavigate();
    const queryClient = useQueryClient();

    const { mutate: logout, isLoading }= useMutation({
        mutationFn: logoutApi,
        onSuccess: () => {
            queryClient.removeQueries();
            navigate("/login", { replace: true });// replace  is true browser can't go back to previous page
        }
    })
    return {logout, isLoading};
}