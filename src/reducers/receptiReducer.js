const receptiReducer = (state, action) => {
  switch (action.type) {
    case "UPDATE_LIKES":
      
      return state.map(r => {
        if(r.id !== action.payload.id){
          return r;
        }if(r.liked){
          return r;
        }
        return {
          ...r,
          likes: r.likes + 1,
          dislikes: r.dislikes ? r.dislikes - 1 : r.dislikes,
          liked: true,
          disliked: false
        }
      })
      case "UPDATE_DISLIKES":
      
      return state.map(r => {
        if(r.id !== action.payload.id){
          return r;
        }
        if(r.disliked) {
          return r;
        }
        return {
          ...r,
          dislikes: r.dislikes + 1,
          likes: r.liked ? r.likes - 1 : r.likes,
          disliked: true,
          liked: false
        };
      })
  
    default:
      return state;
  }
}



export default receptiReducer;