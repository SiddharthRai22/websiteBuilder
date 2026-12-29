import axios from "axios";
import { useDispatch } from "react-redux";
import { serverUrl } from "../App";
import { setUserData } from "../redux/userSlice";

export default function useLogout(onComplete) {
  const dispatch = useDispatch();
  return async () => {
    dispatch(setUserData(null));
    onComplete?.();
    try {
      await axios.get(`${serverUrl}/api/auth/logout`, { withCredentials: true });
    } catch (error) {
      console.log(error);
    }
  };
}
