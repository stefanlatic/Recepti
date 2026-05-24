const receptiReducer = (state, action) => {
  switch (action.type) {
    case "UPDATE_LIKES":

      return state.map(r => {
        if (r.id !== action.payload.id) {
          return r;
        } if (r.liked) {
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
        if (r.id !== action.payload.id) {
          return r;
        }
        if (r.disliked) {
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
    case "ADD_COMMENT":
      return state.map((r) =>
        r.id === action.payload.id
          ? {
            ...r,
            comments: [
              {
                id: Date.now(),
                user: action.payload.user,
                text: action.payload.text,
              },
              ...r.comments,
            ],
          }
          : r
      );

    default:
      return state;
  }
}



export default receptiReducer;