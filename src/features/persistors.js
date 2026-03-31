import { persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";

//--------------------------------------------------
// Slices import all slice reducers
//--------------------------------------------------
import { userSliceReduce } from "./slices/userSlice";
import themeReducer from "./slices/themeSlice";

//--------------------------------------------------
// Slice-level persist configs
//--------------------------------------------------
const userPersistConfig = {
  key: "user",
  storage,
  whitelist: ["profile", "preferences", "isLoggedIn", "roles"], // persist auth state across refresh
};

//---------------------------------------------------
// Wrap slices with persistReducer individually
//---------------------------------------------------
const persistedUserReducer = persistReducer(userPersistConfig, userSliceReduce);

//---------------------------------------------------
// Export all collections of persisters
//---------------------------------------------------
const persistors = {
  user: persistedUserReducer,
  theme: persistReducer(
    {
      key: "theme",
      storage,
      whitelist: ["mode"],
    },
    themeReducer,
  ),
};

export default persistors;
