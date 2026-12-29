import axios from "axios";
import { useDispatch } from "react-redux";
import { serverUrl } from "../App";
import { setUserData } from "../redux/userSlice";

export default function useLogout(onComplete) {
  const dispatch = useDispatch();
  return async () => {
    try {
      await axios.get(`${serverUrl}/api/auth/logout`, { withCredentials: true });
      dispatch(setUserData(null));
      onComplete?.();
    } catch (error) {
      console.log(error);
    }
  };
}
