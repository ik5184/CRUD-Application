import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const createUser=createAsyncThunk("createUser",async (data)=>{
    const response=await fetch("https://68a6f152639c6a54e9a067c9.mockapi.io/crud",{
        method:'POST',
        headers:{
            "Content-Type":"application/json",
        },
        body: JSON.stringify(data),
    });
    
    try{
        const data=await response.json();
        return data;
       
    }
    catch(error){
       return "Something wrong...."
    }


})

export const showUser=createAsyncThunk("showUser", async ()=>{
    const response= await fetch("https://68a6f152639c6a54e9a067c9.mockapi.io/crud");
try{
     const data =await response.json();
     
     return data;

}
catch(error){
    return "error found"
}

})

export const deleteUser=createAsyncThunk("deleteUser", async (id)=>{
    const response= await fetch(`https://68a6f152639c6a54e9a067c9.mockapi.io/crud/${id}`,{
        method: 'DELETE'},
    );
try{
     const data =await response.json();
     
     return data;

}
catch(error){
    return "error in deleting user"
}

})

export const updateUser=createAsyncThunk("updateUser",async (data)=>{
    const response=await fetch(`https://68a6f152639c6a54e9a067c9.mockapi.io/crud/${data.id}`,{
        method:'PUT',
        headers:{
            "Content-Type":"application/json",
        },
        body: JSON.stringify(data),
    });
    
    try{
        const data=await response.json();
        return data;
       
    }
    catch(error){
       return "Something wrong...."
    }


})


export const userDetail=createSlice({
    name:'userDetail',
    initialState:{
        user:[],
        loading:false,
        error:null,
        searchData:"",
    },
    reducers:{
        searchUser:(state,action)=>{
            state.searchData=action.payload

        }

    },

    extraReducers:(builder)=>{
        builder.addCase(createUser.pending,(state,action)=>{
            state.loading=true
        })
        .addCase(createUser.fulfilled,(state,action)=>{
            state.user.push(action.payload)
        })
        .addCase(createUser.rejected,(state,action)=>{
            state.loading=false;
            state.error=action.payload.message;

        })
        .addCase(showUser.pending,(state,action)=>{
            state.loading=true
        })
        .addCase(showUser.fulfilled,(state,action)=>{
            state.user=action.payload
        })
        .addCase(showUser.rejected,(state,action)=>{
            state.loading=false;
            state.error=action.payload.message;


        })
        .addCase(deleteUser.pending,(state,action)=>{
            state.loading=true
        })
        .addCase(deleteUser.fulfilled,(state,action)=>{
            const id=action.payload.id;

            state.user=state.user.filter((item)=>item.id!=id)
        })
        .addCase(deleteUser.rejected,(state,action)=>{
            state.loading=false;
            state.error=action.payload.message;


        })
        .addCase(updateUser.pending,(state,action)=>{
            state.loading=true
        })
        .addCase(updateUser.fulfilled,(state,action)=>{

            
state.user = state.user.map((ele) =>
    ele.id === action.payload.id ? action.payload : ele
);

        })
        .addCase(updateUser.rejected,(state,action)=>{
            state.loading=false;
            state.error=action.payload.message;


        })
    },
   
})

export const {searchUser}=userDetail.actions;
export default userDetail.reducer
