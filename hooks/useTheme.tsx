import { setTheme, toggleTheme } from "@/features/theme/themeSlice";
import { RootState } from "@/store/store";
import { useDispatch, useSelector } from "react-redux";

const useTheme = () => {
  const dispatch = useDispatch();
  const isDark = useSelector((state: RootState) => state.theme.isDark);

  return {
    isDark,
    toggleTheme: () => dispatch(toggleTheme()),
    setTheme: (isDark: boolean) => dispatch(setTheme(isDark)),
  };
};

export default useTheme;
