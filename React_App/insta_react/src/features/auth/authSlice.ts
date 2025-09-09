import { createSlice , createAsyncThunk} from '@reduxjs/toolkit';
import { RootState } from '../../app/store';
import axios from 'axios';
import {PROPS_AUTHEN,PROPS_NICKNAME,PROPS_PROFILE} from "../typse"


const apiurl = process.env.REACT_APP_DEV_API_URL;

/* 
createAsyncThunkとは非同期処理の実行状況に応じたActionCreatorを生成する関数です
第1引数はtypePrefixと呼ばれる文字列です。typePrefixはActionTypeの接頭辞として利用されます。
第2引数はpayloadCreatorと呼ばれるasync関数（Promiseを返す非同期処理の関数）です。
*/
export const fetchAsyncLogin = createAsyncThunk(
    "auth/post",
    async (authen: PROPS_AUTHEN) => {
        const res = await axios.post(`${apiurl}authen/jwt/create` , authen , {
            headers : {
                "Content-Type": "application/json",
            },
        });
        return res.data;//dataとして読み取る
    }
);

export const fetchAsyncRegister = createAsyncThunk(
    "auth/register",
    async (authen: PROPS_AUTHEN) => {
        const res = await axios.post(`${apiurl}api/register/` , authen , {
            headers : {
                "Content-Type": "application/json",
            },
        });
        return res.data;
    }
);

export const fetchAsyncCreateProf = createAsyncThunk(
    "profile/post",
    async (nickName: PROPS_NICKNAME) => {
        const res = await axios.post(`${apiurl}api/profile/` , nickName, {
            headers: {
                "Content-Type": "application/json",
                Authorization: `JWT ${localStorage.localJWT}`,
            },
        });
        return res.data;
    }
);

export const fetchAsyncUpdateProf = createAsyncThunk(
    "profile/put",
    async (profile: PROPS_PROFILE) => {
        const uploadData = new FormData();
        uploadData.append("nickName" , profile.nickName);
        profile.img && uploadData.append("img" , profile.img , profile.img.name);
        const res = await axios.put(
            `${apiurl}api/profile/${profile.id}/` ,
            uploadData,
            {
                headers : {
                    "Content-Type": "application/json",
                    Authorization: `JWT ${localStorage.localJWT}`,
                },
            }
        );
        return res.data;
    }
);

export const fetchAsyncGetMyProf = createAsyncThunk(
    "profile/get",
    async () => {
        const res = await axios.get(`${apiurl}api/myprofile/`,{
            headers : {
                Authorization: `JWT ${localStorage.localJWT}`,
            },
        });
        return res.data[0];
    }
);

export const fetchAsyncGetProfs = createAsyncThunk(
    "profiles/get",
    async () => {
        const res = await axios.get(`${apiurl}api/profile/`,{
            headers : {
                Authorization: `JWT ${localStorage.localJWT}`,
            },
        });
        return res.data;
    }
);

export const authSlice = createSlice({
  name: 'auth',
  initialState:{
      //モータルの設定
      openSignIn: true,
      openSignUp: false,
      openProfile: false,
      isLoadingAuth: false,
      myProfile: {
          id: 0,
          nickName: "",
          userProfile: 0,
          created_on: "",
          img: "",
      },
      profiles:[
          {
            id: 0,
            nickName: 0,
            userProfile: 0,
            created_on: "",
            img: "",  
          },
      ],
  },
  //stateとactionから新しいstateを生成
  reducers: {
      fetchCredStart(state){
        state.isLoadingAuth = true;
      },
      fetchCredEnd(state){
        state.isLoadingAuth = false;
      },
      //signin
      setOpenSignIn(state) {
        state.openSignIn = true;
      },
      resetOpenSignIn(state) {
        state.openSignIn = false;
      },
      //signup
      setOpenSignUp(state){
        state.openSignUp = true;
      },
      resetOpenSignUp(state) {
        state.openSignUp = false;
      },
      //profile
      setOpenProfile(state){
        state.openProfile = true;
      },
      resetOpenProfile(state){
        state.openProfile = false;
      },
      //profileの上書き
      editNickName(state,action){
        state.myProfile.nickName = action.payload;
      },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchAsyncLogin.fulfilled, (state , action)=>{
        localStorage.setItem("localJWT" , action.payload.access);
    });
    builder.addCase(fetchAsyncCreateProf.fulfilled,(state , action) => {
        state.myProfile = action.payload;
    });
    builder.addCase(fetchAsyncGetMyProf.fulfilled , (state,action) => {
        state.myProfile = action.payload;
    });
    builder.addCase(fetchAsyncGetProfs.fulfilled , (state , action) =>{
        state.profiles = action.payload;
    });
    builder.addCase(fetchAsyncUpdateProf.fulfilled , (state , action) => {
        state.myProfile = action.payload;
        state.profiles = state.profiles.map((prof) =>
            prof.id === action.payload.id ? action.payload : prof
        );
    });
  },
});

export const { fetchCredStart , fetchCredEnd ,setOpenSignIn , resetOpenSignIn , setOpenSignUp , resetOpenSignUp ,setOpenProfile ,resetOpenProfile, editNickName } = authSlice.actions;

export const selectIsLoadingAuth = (state: RootState) =>
  state.auth.isLoadingAuth;
export const selectOpenSignIn = (state: RootState) => state.auth.openSignIn;
export const selectOpenSignUp = (state: RootState) => state.auth.openSignUp;
export const selectOpenProfile = (state: RootState) => state.auth.openProfile;
export const selectProfile = (state: RootState) => state.auth.myProfile;
export const selectProfiles = (state: RootState) => state.auth.profiles;

export default authSlice.reducer;
